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
import { filesize } from "filesize";

export type PendingSpaceCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function PendingSpaceCard({
  providerId,
  ...rest
}: PendingSpaceCardProps) {
  const { data, error } = useFcssProviderStorageStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Pending Space</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          value={data ? filesize(data.pendingBytes, { standard: "iec" }) : null}
          error={!!error}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
