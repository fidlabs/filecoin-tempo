import { useCallback } from "react";
import useSWR, { type SWRConfiguration, type SWRResponse } from "swr";
import useSWRInfinite, {
  SWRInfiniteConfiguration,
  SWRInfiniteResponse,
} from "swr/infinite";
import type {
  FetcherFn,
  NullaryFetcherFn,
  UnaryFetcherFn,
} from "../data-fetching";

type CompositeFetcherKey<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  F extends NullaryFetcherFn<any> | UnaryFetcherFn<any, any>,
> = F extends NullaryFetcherFn<unknown> ? string : [string, Parameters<F>[0]];
type CreateNullaryFetcherHookReturnType<R> = (
  config?: SWRConfiguration<R>
) => SWRResponse<R>;
type CreateUnaryFetcherHookReturnType<R, P> = (
  parameters: P,
  config?: SWRConfiguration<R>
) => SWRResponse<R>;

// Infinite fetcher hook types
type NullaryFetcherInfiniteKeyGenerator<R> = (
  pageIndex: number,
  previousData: R | null
) => string | null;
type UnaryFetcherInfiniteKeyGenerator<R, P> = (
  pageIndex: number,
  previousData: R | null,
  parameters: P
) => [string, P] | null;
type CreateInfiniteNullaryFetcherHookReturnType<R> = (
  config?: SWRInfiniteConfiguration<R>
) => SWRInfiniteResponse<R>;
type CreateInfiniteUnaryFetcherHookReturnType<R, P> = (
  parameters: P,
  config?: SWRInfiniteConfiguration<R>
) => SWRInfiniteResponse<R>;

function createResolver<R, P>(
  fetcher: FetcherFn<R, P>
): (key: CompositeFetcherKey<FetcherFn<R, P>>) => Promise<R> {
  return function resolver(key) {
    const parameters = fetcher.length === 1 ? key[1] : undefined;
    return fetcher(parameters as P) as Promise<R>;
  };
}

export function createFetcherHook<R>(
  fetcher: NullaryFetcherFn<R>,
  queryKey: string
): CreateNullaryFetcherHookReturnType<R>;
export function createFetcherHook<R, P>(
  fetcher: UnaryFetcherFn<R, P>,
  queryKey: string
): CreateUnaryFetcherHookReturnType<R, P>;
export function createFetcherHook<R, P>(
  fetcher: NullaryFetcherFn<R> | UnaryFetcherFn<R, P>,
  queryKey: string
):
  | CreateNullaryFetcherHookReturnType<R>
  | CreateUnaryFetcherHookReturnType<R, P> {
  return function useFetcher(
    parametersOrConfig?: P | SWRConfiguration<R>,
    maybeConfig?: SWRConfiguration<R>
  ) {
    const parameters =
      fetcher.length === 1 ? (parametersOrConfig as P) : undefined;
    const config =
      fetcher.length === 1
        ? maybeConfig
        : (parametersOrConfig as SWRConfiguration<R>);
    const cacheKey = fetcher.length === 1 ? [queryKey, parameters] : queryKey;
    return useSWR(cacheKey, createResolver(fetcher), config);
  };
}

export function createInfiniteFetcherHook<R>(
  fetcher: NullaryFetcherFn<R>,
  infiniteKeyGenerator: NullaryFetcherInfiniteKeyGenerator<R>
): CreateInfiniteNullaryFetcherHookReturnType<R>;
export function createInfiniteFetcherHook<R, P>(
  fetcher: UnaryFetcherFn<R, P>,
  infiniteKeyGenerator: UnaryFetcherInfiniteKeyGenerator<R, P>
): CreateInfiniteUnaryFetcherHookReturnType<R, P>;
export function createInfiniteFetcherHook<R, P>(
  fetcher: NullaryFetcherFn<R> | UnaryFetcherFn<R, P>,
  infiniteKeyGenerator:
    | NullaryFetcherInfiniteKeyGenerator<R>
    | UnaryFetcherInfiniteKeyGenerator<R, P>
):
  | CreateInfiniteNullaryFetcherHookReturnType<R>
  | CreateInfiniteUnaryFetcherHookReturnType<R, P> {
  return function useInifiniteFetcher(
    parametersOrConfig?: P | SWRInfiniteConfiguration<R>,
    maybeConfig?: SWRInfiniteConfiguration<R>
  ) {
    const parameters =
      fetcher.length === 1 ? (parametersOrConfig as P) : undefined;
    const config =
      fetcher.length === 1
        ? maybeConfig
        : (parametersOrConfig as SWRInfiniteConfiguration<R>);

    const generateKey = useCallback(
      (pageIndex: number, previousData: R | null) => {
        return infiniteKeyGenerator(pageIndex, previousData, parameters as P);
      },
      [parameters]
    );

    return useSWRInfinite(generateKey, createResolver(fetcher), config);
  };
}
