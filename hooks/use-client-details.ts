import { fetchClientDetails } from "@/lib/hyperion";
import { QueryKeys } from "@/lib/swr";
import { createFetcherHook } from "@/lib/swr/client";

export const useClientDetails = createFetcherHook(
  fetchClientDetails,
  QueryKeys.CLIENT_DETAILS
);
