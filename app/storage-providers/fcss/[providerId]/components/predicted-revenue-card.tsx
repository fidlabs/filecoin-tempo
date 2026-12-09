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

export type PredictedRevenueCardProps = ServiceKpiCardProps & {
  providerId: string;
};

const formatter = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  notation: "compact",
});

export function PredictedRevenueCard({
  providerId,
  ...rest
}: PredictedRevenueCardProps) {
  const { data, error } = useFcssProviderEconomicsStatistics({ providerId });
  const value = data ? formatter.format(data.predictedRevenueUSD) : null;

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Predicted Revenue</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue error={!!error} value={value} />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
