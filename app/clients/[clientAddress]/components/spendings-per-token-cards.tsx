"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { TokenValue } from "@/components/token-value";
import { CardHeader } from "@/components/ui/card";
import { useClientDetails } from "@/hooks/use-client-details";

export type SpendingsPertTokenCardsProps = {
  clientAddress: string;
};

export function SpendingsPertTokenCards({
  clientAddress,
}: SpendingsPertTokenCardsProps) {
  const { data, error } = useClientDetails(
    { clientAddress },
    { keepPreviousData: true, suspense: true }
  );
  const items = data?.spendLast30DaysByToken ?? [];

  return (
    <>
      {items.map(({ address, decimals, symbol, value }) => (
        <ServiceKpiCard key={address}>
          <CardHeader>
            <ServiceKpiCardHeading>
              {symbol} Spent (30 days)
            </ServiceKpiCardHeading>
          </CardHeader>
          <ServiceKpiCardContent>
            <ServiceKpiCardValue
              error={!!error}
              value={
                data ? (
                  <TokenValue
                    value={value}
                    decimals={decimals}
                    symbol={symbol}
                    locale="en"
                    formatOptions={{
                      maximumFractionDigits: 2,
                      notation: "compact",
                    }}
                  />
                ) : null
              }
            />
          </ServiceKpiCardContent>
        </ServiceKpiCard>
      ))}
    </>
  );
}
