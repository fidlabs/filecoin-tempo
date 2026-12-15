"use client";

import { BarChartSkeleton } from "@/components/bar-chart-skeleton";
import {
  ChartCard,
  ChartCardContent,
  ChartCardHeader,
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
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "@/components/ui/empty";
import { useFcssPaymentsHistory } from "@/hooks/use-fcss-payments-history";
import { useHistoryPeriodContext } from "@/hooks/use-history-period-context";
import { useServiceTypeContext } from "@/hooks/use-service-type-context";
import { TokenValue } from "@/lib/hyperion";
import {
  createChartDateFormatter,
  divideBigInt,
  periodToHyperionWindowSize,
} from "@/lib/utils";
import { uniqBy } from "es-toolkit";
import { DatabaseXIcon } from "lucide-react";
import { useCallback, useMemo } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  createHorizontalChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";

type ChartEntry = {
  date: string;
  volume: number;
  total: number;
};

type Item = {
  key: string;
  label: string;
  data: ChartEntry[] | null;
  variant:
    | "USD"
    | {
        address: string;
        decimals: number;
        symbol: string;
      };
};

export type EarningsOverTimeCardsProps = ChartCardProps;

const Chart = createHorizontalChart<ChartEntry>()({
  ComposedChart,
  XAxis,
  YAxis,
  Bar,
  Line,
});

function ItemCard({
  data,
  error,
  label,
  variant,
  ...rest
}: ChartCardProps &
  Omit<Item, "key"> & {
    error: unknown;
  }) {
  const { serviceType } = useServiceTypeContext();
  const { historyPeriod } = useHistoryPeriodContext();
  const windowSize = periodToHyperionWindowSize(historyPeriod);

  const formatXAxisTick = useMemo(
    () => createChartDateFormatter({ weekDisplay: "start", windowSize }),
    [windowSize]
  );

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

  const formatTooltipLabel = useMemo(
    () => createChartDateFormatter({ windowSize }),
    [windowSize]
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
          <CardTitle>{label}</CardTitle>
          <CardDescription>
            Net amounts recived by SP from settlements, with the running total.
          </CardDescription>
        </ChartCardHeaderText>
      </ChartCardHeader>

      {serviceType === "FWSS" ? (
        <ChartCardContent className="h-[200px]">
          <Empty className="h-full">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <DatabaseXIcon />
              </EmptyMedia>
              <EmptyDescription>FWSS data not available.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </ChartCardContent>
      ) : (
        <ChartCardContent className="h-[200px]">
          {!!error && <ChartErrorState />}
          {!data && !error && <BarChartSkeleton />}
          {!!data && !error && (
            <ChartContainer
              config={{
                volume: {
                  label: "Volume (left)",
                  color: "var(--chart-1)",
                },
                total: {
                  label: "Total (right)",
                  color: "var(--chart-2)",
                },
              }}
              className="aspect-auto h-[200px] w-full"
            >
              <Chart.ComposedChart accessibilityLayer data={data ?? []}>
                <CartesianGrid vertical={false} yAxisId="volume" />
                <Chart.XAxis
                  dataKey="date"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={formatXAxisTick}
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
                      labelFormatter={formatTooltipLabel}
                      valueFormatter={formatValue}
                    />
                  }
                />
                <ChartLegend
                  content={<ChartLegendContent className="justify-start" />}
                />
                <Chart.Bar
                  dataKey="volume"
                  yAxisId="volume"
                  fill="var(--color-volume)"
                  maxBarSize={24}
                  animationDuration={250}
                />
                <Chart.Line
                  dataKey="total"
                  yAxisId="total"
                  dot={false}
                  stroke="var(--color-total)"
                  strokeWidth={2}
                  animationDuration={250}
                />
              </Chart.ComposedChart>
            </ChartContainer>
          )}
        </ChartCardContent>
      )}
    </ChartCard>
  );
}

export function EarningsOverTimeCards(cardProps: EarningsOverTimeCardsProps) {
  const { historyPeriod } = useHistoryPeriodContext();
  const windowSize = periodToHyperionWindowSize(historyPeriod);
  const { data, error } = useFcssPaymentsHistory({ windowSize });

  const items = useMemo(() => {
    const stablecoinItem = {
      key: "stablecoin",
      label: "Stablecoins Earnings Over Time",
      data:
        data?.flatMap((entry) => {
          return {
            date: entry.date,
            volume: Number(entry.stablecoinVolumeUSD),
            total: Number(entry.stablecoinCumulativeTotalUSD),
          };
        }) ?? null,
      variant: "USD",
    } satisfies Item;

    if (!data) return [stablecoinItem];

    const tokens = uniqBy(
      data.flatMap((entry) => {
        return [...entry.volumeByToken, ...entry.cumulativeTotalByToken];
      }),
      (token) => token.address
    );

    const perTokenItems = tokens.flatMap<Item>(
      ({ address, decimals, symbol }) => {
        const decimalFactor = 10n ** BigInt(decimals);
        const formatDecimal = (value: bigint) =>
          divideBigInt(value, decimalFactor, decimals);
        const predicate = (value: TokenValue) => value.address === address;
        const chartData: Item["data"] =
          data?.map((entry) => {
            const volumeRaw = entry.volumeByToken.find(predicate);
            const volume =
              volumeRaw !== undefined ? formatDecimal(volumeRaw.value) : 0;
            const totalRaw = entry.cumulativeTotalByToken.find(predicate);
            const total =
              totalRaw !== undefined ? formatDecimal(totalRaw.value) : 0;

            return {
              date: entry.date,
              volume,
              total,
            };
          }) ?? [];

        return {
          key: address,
          label: `${symbol} Earnings Over Time`,
          data: chartData,
          variant: {
            address,
            decimals,
            symbol,
          },
        };
      }
    );

    return [stablecoinItem, ...perTokenItems];
  }, [data]);

  return (
    <>
      {items.map(({ key, ...itemProps }) => (
        <ItemCard {...cardProps} {...itemProps} key={key} error={error} />
      ))}
    </>
  );
}
