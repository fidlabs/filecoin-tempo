import { fetchFcssDealsList } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useFcssDeals = createFetcherHook(
  fetchFcssDealsList,
  QueryKeys.FCSS_DEALS_LIST
);
