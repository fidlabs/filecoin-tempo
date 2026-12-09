"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardProps,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { CardHeader } from "@/components/ui/card";
import { useFcssProviderEconomicsStatistics } from "@/hooks/use-fcss-provider-economics-statistics";

export type TotalRailsCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function TotalRailsCard({ providerId, ...rest }: TotalRailsCardProps) {
  const { data, error } = useFcssProviderEconomicsStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Total Rails</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          error={!!error}
          value={data?.totalRailsCount ?? null}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
