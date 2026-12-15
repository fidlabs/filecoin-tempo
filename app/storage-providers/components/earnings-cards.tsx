"use client";

import { historyPeriodLabel } from "@/components/history-period-context";
import {
  ServiceKpiCard,
  ServiceKpiCardBreakdown,
  ServiceKpiCardBreakdownProps,
  ServiceKpiCardChange,
  ServiceKpiCardChangeProps,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { TokenValue as TokenValueDisplay } from "@/components/token-value";
import { CardHeader } from "@/components/ui/card";
import { useDelayedFlag } from "@/hooks/use-delayed-flag";
import { useHistoryPeriodContext } from "@/hooks/use-history-period-context";
import { useStorageProvidersStatistics } from "@/hooks/use-storage-providers-statistics";
import type { TokenValue } from "@/lib/hyperion";
import { divideBigInt } from "@/lib/utils";
import { type ReactNode, useMemo } from "react";

type Item = {
  key: string;
  label: string;
  value: ReactNode | null;
  change: ServiceKpiCardChangeProps["change"] | null;
  breakdownValues: ServiceKpiCardBreakdownProps["values"];
};

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
  notation: "compact",
});

function calculateChangeValue<T extends bigint | number>(
  current: T | null,
  previous: T | null
): number | null {
  if (current === null || previous === null) return null;
  // prevent division by zero
  if (typeof current === "bigint" ? previous === 0n : previous === 0)
    return null;

  if (typeof current === "number") return current / previous - 1;

  return divideBigInt(current, previous as bigint, 4) - 1;
}

export function EarningsCards() {
  const { historyPeriod } = useHistoryPeriodContext();
  const { data, isValidating } = useStorageProvidersStatistics(
    {
      period: historyPeriod,
    },
    { suspense: true, keepPreviousData: true }
  );

  const isLoading = useDelayedFlag(isValidating, 500);

  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  const items = useMemo(() => {
    const stablecoinCurrent = data?.current.stablecoinEarningsUSD.total ?? null;
    const stablecoinPrevious =
      data?.previous?.stablecoinEarningsUSD.total ?? null;
    const fcssCurrent = data?.current.stablecoinEarningsUSD.fcss ?? null;
    const fwssCurrent = data?.current.stablecoinEarningsUSD.fwss ?? null;

    const stablecoinItem = {
      key: "stablecoin",
      label: "Stablecoins Earnings",
      value:
        stablecoinCurrent !== null
          ? usdFormatter.format(stablecoinCurrent)
          : null,
      change: isLoading
        ? null
        : {
            type: "percent",
            window: historyPeriodLabel(historyPeriod),
            value: calculateChangeValue(stablecoinCurrent, stablecoinPrevious),
          },
      breakdownValues: {
        FCSS: fcssCurrent,
        FWSS: isLoading ? null : (fwssCurrent ?? "N/A"),
      },
    } satisfies Item;

    if (!data) return [stablecoinItem];

    const perTokenItems = data.current.earningsByToken.total.flatMap<Item>(
      ({ address, decimals, symbol, value: currentValue }) => {
        const predicate = (candidate: TokenValue) =>
          candidate.address === address;
        const previous = data.previous?.earningsByToken.total.find(predicate);
        const fcss = data.current.earningsByToken.fcss.find(predicate);
        if (fcss === undefined) return [];

        const fwss = data.current.earningsByToken.fwss?.find(predicate);

        const formatter = new Intl.NumberFormat("en-US", {
          maximumFractionDigits: Math.min(decimals, 2),
          notation: "compact",
        });
        const decimalFactor = 10n ** BigInt(decimals);
        const format = (value: bigint) => {
          return (
            formatter.format(divideBigInt(value, decimalFactor, decimals)) +
            ` ${symbol}`
          );
        };

        const item = {
          key: address,
          label: `${symbol} Earnings`,
          value: isLoading ? null : (
            <TokenValueDisplay
              value={currentValue}
              decimals={decimals}
              symbol={symbol}
              formatOptions={{
                maximumFractionDigits: 2,
                notation: "compact",
              }}
            />
          ),
          change: isLoading
            ? null
            : {
                type: "percent",
                window: historyPeriodLabel(historyPeriod),
                value: previous
                  ? calculateChangeValue(currentValue, previous.value)
                  : null,
              },
          breakdownValues: {
            FCSS: isLoading ? null : format(fcss.value),
            FWSS: isLoading ? null : fwss ? format(fwss.value) : "N/A",
          },
        } satisfies Item;

        return item;
      }
    );

    return [stablecoinItem, ...perTokenItems];
  }, [data, historyPeriod, isLoading]);

  return (
    <>
      {items.map((item) => (
        <ServiceKpiCard key={item.key}>
          <CardHeader>
            <ServiceKpiCardHeading>{item.label}</ServiceKpiCardHeading>
          </CardHeader>
          <ServiceKpiCardContent>
            <ServiceKpiCardValue value={item.value} />
            <ServiceKpiCardChange change={item.change} />
            <ServiceKpiCardBreakdown values={item.breakdownValues} compact />
          </ServiceKpiCardContent>
        </ServiceKpiCard>
      ))}
    </>
  );
}
