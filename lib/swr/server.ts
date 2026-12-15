import { preload, type CacheData } from "swr";
import type { NullaryFetcherFn, UnaryFetcherFn } from "../data-fetching";

type NullaryFetcherPreloadFn<R> = () => CacheData<R>;
type UnaryFetcherPreloadFn<R, P> = (parameters: P) => CacheData<R>;

export function createPreloader<R>(
  fetcher: NullaryFetcherFn<R>,
  queryKey: string
): NullaryFetcherPreloadFn<R>;
export function createPreloader<R, P>(
  fetcher: UnaryFetcherFn<R, P>,
  queryKey: string
): UnaryFetcherPreloadFn<R, P>;
export function createPreloader<R, P>(
  fetcher: NullaryFetcherFn<R> | UnaryFetcherFn<R, P>,
  queryKey: string
): NullaryFetcherPreloadFn<R> | UnaryFetcherPreloadFn<R, P> {
  function preloadInner(parameters?: P): CacheData<R> {
    const cacheKey = fetcher.length === 1 ? [queryKey, parameters] : queryKey;
    return preload(cacheKey, () =>
      fetcher(parameters as P)
    ) as unknown as CacheData<R>;
  }

  return preloadInner;
}
