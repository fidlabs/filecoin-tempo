import { fetchFcssPaymentsHistory } from "@/lib/hyperion";
import { createFetcherHook, QueryKeys } from "@/lib/swr";

export const useFcssPaymentsHistory = createFetcherHook(
  fetchFcssPaymentsHistory,
  QueryKeys.FCSS_PAYMENTS_HISTORY
);
