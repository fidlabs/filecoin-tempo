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

export type AverageSlaCardProps = ServiceKpiCardProps & {
  clientAddress: string;
};

const percentageFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
  minimumFractionDigits: 1,
});

export function AverageSlaCard({
  clientAddress,
  ...rest
}: AverageSlaCardProps) {
  const { data, error } = useClientDetails({ clientAddress });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Average SLA</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          error={!!error}
          value={
            data
              ? data.averageSla !== null
                ? percentageFormatter.format(data.averageSla)
                : "N/A"
              : null
          }
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
