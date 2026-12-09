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

export type UnknownDealsCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function UnknownDealsCard({
  providerId,
  ...rest
}: UnknownDealsCardProps) {
  const { data, error } = useFcssProviderComplianceStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Unknown Deals</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          value={data?.unknownDealsCount ?? null}
          error={!!error}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
