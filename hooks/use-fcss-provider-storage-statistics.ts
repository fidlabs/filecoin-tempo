import { fetchFcssProviderStorageStatistics } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useFcssProviderStorageStatistics = createFetcherHook(
  fetchFcssProviderStorageStatistics,
  QueryKeys.FCSS_PROVIDER_STORAGE_STATISTICS
);
