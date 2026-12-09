import { fetchFcssProviderComplianceStatistics } from "@/lib/hyperion";
import { createFetcherHook, QueryKeys } from "@/lib/swr";

export const useFcssProviderComplianceStatistics = createFetcherHook(
  fetchFcssProviderComplianceStatistics,
  QueryKeys.FCSS_PROVIDER_COMPLIANCE_STATISTICS
);
