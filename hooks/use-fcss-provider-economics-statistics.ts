import { fetchFcssProviderEconomicsStatistics } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useFcssProviderEconomicsStatistics = createFetcherHook(
  fetchFcssProviderEconomicsStatistics,
  QueryKeys.FCSS_PROVIDER_ECONOMICS_STATISTICS
);
