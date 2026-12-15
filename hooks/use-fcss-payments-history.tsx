import { fetchFcssPaymentsHistory } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";

export const useFcssPaymentsHistory = createFetcherHook(
  fetchFcssPaymentsHistory,
  QueryKeys.FCSS_PAYMENTS_HISTORY
);
