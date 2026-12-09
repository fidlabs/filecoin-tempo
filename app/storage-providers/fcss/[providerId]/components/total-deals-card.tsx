"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardProps,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { CardHeader } from "@/components/ui/card";
import { useFcssProviderStorageStatistics } from "@/hooks/use-fcss-provider-storage-statistics";

export type TotalDealsCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function TotalDealsCard({ providerId, ...rest }: TotalDealsCardProps) {
  const { data, error } = useFcssProviderStorageStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Total Deals</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          value={data?.totalDealsCount ?? null}
          error={!!error}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
