import { fetchStorageProvidersHistory } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useStorageProvidersHistory = createFetcherHook(
  fetchStorageProvidersHistory,
  QueryKeys.STORAGE_PROVIDERS_HISTORY
);
