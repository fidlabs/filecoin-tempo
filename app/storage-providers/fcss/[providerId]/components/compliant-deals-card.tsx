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

export type CompliantDealsCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function CompliantDealsCard({
  providerId,
  ...rest
}: CompliantDealsCardProps) {
  const { data, error } = useFcssProviderComplianceStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Compliant Deals</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          value={data?.compliantDealsCount ?? null}
          error={!!error}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
