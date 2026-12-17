"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardProps,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { CardHeader } from "@/components/ui/card";
import { useClientDetails } from "@/hooks/use-client-details";

export type StablecoinsSpentCardProps = ServiceKpiCardProps & {
  clientAddress: string;
};

const usdFormatter = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

export function StablecoinsSpentCard({
  clientAddress,
  ...rest
}: StablecoinsSpentCardProps) {
  const { data, error } = useClientDetails({ clientAddress });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>
          Stablecoins Spent (30 days)
        </ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          error={!!error}
          value={
            data ? usdFormatter.format(data.stablecoinSpendLast30DaysUSD) : null
          }
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
