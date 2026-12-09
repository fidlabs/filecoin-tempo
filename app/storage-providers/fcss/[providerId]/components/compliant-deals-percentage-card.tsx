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

export type CompliantDealsPercentageCardProps = ServiceKpiCardProps & {
  providerId: string;
};

const formatter = new Intl.NumberFormat(undefined, {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function CompliantDealsPercentageCard({
  providerId,
  ...rest
}: CompliantDealsPercentageCardProps) {
  const { data, error } = useFcssProviderComplianceStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Compliant Deals (%)</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          value={
            data
              ? data.compliantDealsPercentage !== null
                ? formatter.format(data.compliantDealsPercentage)
                : "-"
              : null
          }
          error={!!error}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
