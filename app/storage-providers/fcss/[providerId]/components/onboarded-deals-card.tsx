"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardProps,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { CardHeader } from "@/components/ui/card";
import { useFcssProviderStorageStatistics } from "@/hooks/use-fcss-provider-storage-statistics";

export type OnboardedDealsCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function OnboardedDealsCard({
  providerId,
  ...rest
}: OnboardedDealsCardProps) {
  const { data, error } = useFcssProviderStorageStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Onboarded Deals</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          value={data?.onboardedDealsCount ?? null}
          error={!!error}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
