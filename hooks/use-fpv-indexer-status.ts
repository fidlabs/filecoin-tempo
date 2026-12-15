import { fetchStatus } from "@/lib/fpv-indexer";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useFpvIndexerStatus = createFetcherHook(
  fetchStatus,
  QueryKeys.FPV_INDEXER_STATUS
);
