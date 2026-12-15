import { fetchClientsHistory } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useClientsHistory = createFetcherHook(
  fetchClientsHistory,
  QueryKeys.CLIENTS_HISTORY
);
