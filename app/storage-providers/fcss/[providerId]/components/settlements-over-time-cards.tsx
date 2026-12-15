"use client";

import { BarChartSkeleton } from "@/components/bar-chart-skeleton";
import {
  ChartCard,
  ChartCardContent,
  ChartCardHeader,
  ChartCardHeaderExtra,
  ChartCardHeaderExtraLabel,
  ChartCardHeaderExtraValue,
  ChartCardHeaderText,
  type ChartCardProps,
} from "@/components/chart-card";
import { ChartErrorState } from "@/components/chart-error-state";
import { CardDescription, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useFcssPaymentsHistory } from "@/hooks/use-fcss-payments-history";
import type { FcssPaymentsHistory, TokenValue } from "@/lib/hyperion";
import { cn, createChartDateFormatter, divideBigInt } from "@/lib/utils";
import { identity, last, uniqBy, zipWith } from "es-toolkit";
import { omit } from "es-toolkit/fp";
import { type ComponentProps, useCallback, useMemo } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  createHorizontalChart,
  Line,
  TooltipItemSorter,
  XAxis,
  YAxis,
} from "recharts";

type Token = Omit<TokenValue, "value">;

type ChartEntry = {
  date: string;
  grossVolume: number;
  grossTotal: number;
  netVolume: number;
  netTotal: number;
  fees: number;
};

type Item = {
  key: string;
  data: ChartEntry[] | null;
  variant:
    | "USD"
    | {
        address: string;
        decimals: number;
        symbol: string;
      };
};

export type SettlementsOverTimeCardsProps = ComponentProps<"div"> & {
  providerId: string;
};

const Chart = createHorizontalChart<ChartEntry>()({
  ComposedChart,
  XAxis,
  YAxis,
  Bar,
  Line,
});

const formatDate = createChartDateFormatter({ windowSize: "month" });
const tooltipOrder = [
  "grossVolume",
  "netVolume",
  "fees",
  "grossTotal",
  "netTotal",
] satisfies Exclude<keyof ChartEntry, "date">[];

const tooltipItemSorter: TooltipItemSorter = (item) => {
  return typeof item.dataKey === "string"
    ? (tooltipOrder as string[]).indexOf(item.dataKey)
    : undefined;
};

const tokenValueToToken = omit<TokenValue, "value">(["value"]);

function getUniqueTokens(...inputs: FcssPaymentsHistory[]): Token[] {
  const allTokens = inputs.flatMap((input) => {
    return input.flatMap((entry) => {
      return [
        ...entry.cumulativeTotalByToken.map(tokenValueToToken),
        ...entry.volumeByToken.map(tokenValueToToken),
      ];
    });
  });

  return uniqBy(allTokens, (token) => token.address);
}

function ItemCard({
  data,
  error,
  variant,
  ...rest
}: ChartCardProps & Omit<Item, "key"> & { error: unknown }) {
  const lastItem = last(data ?? []);

  const formatYAxisTick = useCallback(
    (value: unknown) => {
      if (typeof value !== "number") return String(value);

      const formatter = new Intl.NumberFormat("en", {
        style: variant === "USD" ? "currency" : "decimal",
        currency: variant === "USD" ? "USD" : undefined,
        notation: "compact",
        maximumFractionDigits: 2,
      });

      return formatter.format(value);
    },
    [variant]
  );

  const formatValue = useCallback(
    (value: unknown) => {
      if (typeof value !== "number") return String(value);

      const formatter = new Intl.NumberFormat("en", {
        style: variant === "USD" ? "currency" : "decimal",
        currency: variant === "USD" ? "USD" : undefined,
        maximumFractionDigits:
          variant === "USD" ? 2 : Math.min(variant.decimals, 6),
      });

      return variant === "USD"
        ? formatter.format(value)
        : formatter.format(value) + ` ${variant.symbol}`;
    },
    [variant]
  );

  return (
    <ChartCard {...rest}>
      <ChartCardHeader>
        <ChartCardHeaderText>
          <CardTitle>
            {variant === "USD" ? "Stablecoin" : variant.symbol} Settlements Over
            Time
          </CardTitle>
          <CardDescription>
            Monthly settled deals values, with running total. Gross and net
            amounts.
          </CardDescription>
        </ChartCardHeaderText>

        <ChartCardHeaderExtra>
          <ChartCardHeaderExtraValue
            error={!!error}
            value={lastItem ? formatValue(lastItem.grossTotal) : null}
          />
          <ChartCardHeaderExtraLabel>
            Gross Total Today
          </ChartCardHeaderExtraLabel>
        </ChartCardHeaderExtra>
      </ChartCardHeader>

      <ChartCardContent className="h-[200px]">
        {!!error && <ChartErrorState />}
        {!data && !error && <BarChartSkeleton />}
        {!!data && !error && (
          <ChartContainer
            config={{
              grossVolume: {
                label: "Gross Volume (left)",
                color: "var(--chart-2)",
              },
              grossTotal: {
                label: "Gross Total (right)",
                color: "var(--chart-2)",
              },
              netVolume: {
                label: "Net Volume (left)",
                color: "var(--chart-1)",
              },
              netTotal: {
                label: "Net Total (right)",
                color: "var(--chart-1)",
              },
              fees: {
                label: "Fees",
              },
            }}
            className="aspect-auto h-[200px] w-full"
          >
            <Chart.ComposedChart accessibilityLayer data={data} barGap={-24}>
              <CartesianGrid vertical={false} yAxisId="volume" />
              <Chart.XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={formatDate}
              />
              <Chart.YAxis
                yAxisId="volume"
                width="auto"
                orientation="left"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                tickFormatter={formatYAxisTick}
                interval={0}
              />
              <Chart.YAxis
                yAxisId="total"
                width="auto"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                tickFormatter={formatYAxisTick}
                interval={0}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={formatDate}
                    valueFormatter={formatValue}
                    itemSorter={tooltipItemSorter}
                  />
                }
                itemSorter={tooltipItemSorter}
              />
              <ChartLegend
                content={<ChartLegendContent className="justify-start" />}
              />

              <Chart.Bar
                dataKey="grossVolume"
                yAxisId="volume"
                fill="var(--color-grossVolume)"
                barSize={24}
                animationDuration={250}
              />
              <Chart.Bar
                dataKey="netVolume"
                yAxisId="volume"
                fill="var(--color-netVolume)"
                barSize={24}
                animationDuration={250}
              />
              <Chart.Bar
                dataKey="fees"
                yAxisId="volume"
                fillOpacity={0}
                barSize={24}
                animationDuration={250}
                legendType="none"
              />

              <Chart.Line
                dataKey="netTotal"
                yAxisId="total"
                dot={false}
                stroke="var(--color-netTotal)"
                strokeWidth={2}
                strokeDasharray="5 5"
                animationDuration={250}
              />
              <Chart.Line
                dataKey="grossTotal"
                yAxisId="total"
                dot={false}
                stroke="var(--color-grossTotal)"
                strokeWidth={2}
                animationDuration={250}
              />
            </Chart.ComposedChart>
          </ChartContainer>
        )}
      </ChartCardContent>
    </ChartCard>
  );
}

export function SettlementsOverTimeCards({
  className,
  providerId,
  ...rest
}: SettlementsOverTimeCardsProps) {
  const { data: grossData, error: grossError } = useFcssPaymentsHistory(
    {
      windowSize: "month",
      providerId,
      netAmounts: false,
    },
    { suspense: true }
  );
  const { data: netData, error: netError } = useFcssPaymentsHistory(
    {
      windowSize: "month",
      providerId,
      netAmounts: true,
    },
    { suspense: true }
  );
  const error = grossError || netError;

  const items = useMemo(() => {
    const stablecoinData =
      grossData !== undefined && netData !== undefined
        ? zipWith(grossData, netData, (gross, net) => {
            return {
              date: gross.date,
              grossVolume: gross.stablecoinVolumeUSD,
              grossTotal: gross.stablecoinCumulativeTotalUSD,
              netVolume: net.stablecoinVolumeUSD,
              netTotal: net.stablecoinCumulativeTotalUSD,
              fees: gross.stablecoinVolumeUSD - net.stablecoinVolumeUSD,
            } satisfies ChartEntry;
          })
        : null;

    const stablecoinItem = {
      key: "stablecoin",
      data: stablecoinData,
      variant: "USD",
    } satisfies Item;

    if (!grossData || !netData) return [stablecoinItem];

    const perTokenItems = getUniqueTokens(grossData, netData).flatMap<Item>(
      (token) => {
        const tokenPredicate = (candidate: TokenValue) =>
          candidate.address === token.address;
        const perTokenData = zipWith(grossData, netData, (gross, net) => {
          const grossTotal = gross.cumulativeTotalByToken.find(tokenPredicate);
          if (!grossTotal) return [];

          const grossVolume = gross.volumeByToken.find(tokenPredicate);
          if (!grossVolume) return [];

          const netTotal = net.cumulativeTotalByToken.find(tokenPredicate);
          if (!netTotal) return [];

          const netVolume = net.volumeByToken.find(tokenPredicate);
          if (!netVolume) return [];

          const decimalFactor = 10n ** BigInt(token.decimals);

          function formatDecimals(value: bigint) {
            return divideBigInt(value, decimalFactor, token.decimals);
          }

          return {
            date: gross.date,
            grossVolume: formatDecimals(grossVolume.value),
            grossTotal: formatDecimals(grossTotal.value),
            netVolume: formatDecimals(netVolume.value),
            netTotal: formatDecimals(netTotal.value),
            fees: formatDecimals(grossVolume.value - netVolume.value),
          } as const satisfies ChartEntry;
        }).flatMap(identity);

        return {
          key: token.address,
          data: perTokenData,
          variant: token,
        } satisfies Item;
      }
    );

    return [stablecoinItem, ...perTokenItems];
  }, [grossData, netData]);

  return (
    <div {...rest} className={cn("grid gap-4", className)}>
      {items.map(({ key, ...itemProps }) => (
        <ItemCard {...itemProps} key={key} error={error} />
      ))}
    </div>
  );
}
