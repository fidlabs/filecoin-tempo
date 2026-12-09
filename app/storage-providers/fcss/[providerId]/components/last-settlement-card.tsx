"use client";

import { LocalDate } from "@/components/local-date";
import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardProps,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { CardHeader } from "@/components/ui/card";
import { useFcssProviderEconomicsStatistics } from "@/hooks/use-fcss-provider-economics-statistics";

export type LastSettlementCardProps = ServiceKpiCardProps & {
  providerId: string;
};

function isCurrentYear(dateInput: string | null): boolean {
  if (dateInput === null) return false;

  const date = new Date(dateInput);
  const now = new Date();

  return date.getFullYear() === now.getFullYear();
}

export function LastSettlementCard({
  providerId,
  ...rest
}: LastSettlementCardProps) {
  const { data, error } = useFcssProviderEconomicsStatistics({ providerId });
  const value = data ? (
    data.lastSettlementAt !== null ? (
      <LocalDate
        date={data.lastSettlementAt}
        options={{
          day: "numeric",
          month: "short",
          year: isCurrentYear(data.lastSettlementAt) ? undefined : "2-digit",
        }}
      />
    ) : (
      "-"
    )
  ) : null;

  return (
    <ServiceKpiCard {...rest}>
      <CardHeader>
        <ServiceKpiCardHeading>Last Settlement</ServiceKpiCardHeading>
      </CardHeader>
      <ServiceKpiCardContent>
        <ServiceKpiCardValue error={!!error} value={value} />
      </ServiceKpiCardContent>
    </ServiceKpiCard>
  );
}
