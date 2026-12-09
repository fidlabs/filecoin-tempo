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

export type CommittedSpaceCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function CommittedSpaceCard({
  providerId,
  ...rest
}: CommittedSpaceCardProps) {
  const { data, error } = useFcssProviderStorageStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Committed Space</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          error={!!error}
          value={
            data ? filesize(data.committedBytes, { standard: "iec" }) : null
          }
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
