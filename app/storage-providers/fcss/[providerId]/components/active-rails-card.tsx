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

export type ActiveRailsCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function ActiveRailsCard({ providerId, ...rest }: ActiveRailsCardProps) {
  const { data, error } = useFcssProviderEconomicsStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Active Rails</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          error={!!error}
          value={data?.activeRailsCount ?? null}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
