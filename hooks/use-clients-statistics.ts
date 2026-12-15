import { fetchClientsStatistics } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useClientsStatistics = createFetcherHook(
  fetchClientsStatistics,
  QueryKeys.CLIENTS_STATISTICS
);
