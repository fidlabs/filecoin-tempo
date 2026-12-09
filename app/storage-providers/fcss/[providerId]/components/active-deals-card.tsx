"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardProps,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { CardHeader } from "@/components/ui/card";
import { useFcssProviderComplianceStatistics } from "@/hooks/use-fcss-provider-compliace-statistics";

export type ActiveDealsCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function ActiveDealsCard({ providerId, ...rest }: ActiveDealsCardProps) {
  const { data, error } = useFcssProviderComplianceStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Active Deals</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          error={!!error}
          value={data?.activeDealsCount ?? null}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
