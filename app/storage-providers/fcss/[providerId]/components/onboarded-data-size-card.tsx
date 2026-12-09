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

export type OnboardedDataSizeCardProps = ServiceKpiCardProps & {
  providerId: string;
};

export function OnboardedDataSizeCard({
  providerId,
  ...rest
}: OnboardedDataSizeCardProps) {
  const { data, error } = useFcssProviderStorageStatistics({ providerId });

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Onboarded Data Size</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue
          value={
            data ? filesize(data.onboardedBytes, { standard: "iec" }) : null
          }
          error={!!error}
        />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
