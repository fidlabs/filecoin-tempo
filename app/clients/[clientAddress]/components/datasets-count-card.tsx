"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardBreakdown,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardProps,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { CardHeader } from "@/components/ui/card";
import { useClientDetails } from "@/hooks/use-client-details";

export type DatasetsCountCardProps = ServiceKpiCardProps & {
  clientAddress: string;
};

export function DatasetsCountCard({
  clientAddress,
  ...rest
}: DatasetsCountCardProps) {
  const { data, error } = useClientDetails({ clientAddress });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Number of Datasets</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          error={!!error}
          value={data ? (data.datasetsCount.total ?? "N/A") : null}
        />
        <ServiceKpiCardBreakdown
          compact
          values={{
            FCSS: data ? (data.datasetsCount.fcss ?? "N/A") : null,
            FWSS: data ? (data.datasetsCount.fwss ?? "N/A") : null,
          }}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
