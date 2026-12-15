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
import { fetchFcssOnboardedDataHistory } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";
import { createChartDateFormatter } from "@/lib/utils";
import { last } from "es-toolkit";
import { filesize } from "filesize";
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

export type OnboardedDataOverTimeCardProps = Omit<
  ChartCardProps,
  "children"
> & {
  providerId: string;
};

type ChartEntry = {
  date: string;
  volume: number;
  cumulativeTotal: number;
};

const Chart = createHorizontalChart<ChartEntry>()({
  ComposedChart,
  XAxis,
  YAxis,
  Bar,
  Line,
});

const useHistory = createFetcherHook(
  fetchFcssOnboardedDataHistory,
  QueryKeys.FCSS_ONBOARDED_DATA_HISTORY
);

const formatXAxisTick = createChartDateFormatter({
  weekDisplay: "start",
  windowSize: "week",
});
const formatTooltipLabel = createChartDateFormatter({ windowSize: "week" });

export function OnboardedDataOverTimeCard({
  providerId,
  ...rest
}: OnboardedDataOverTimeCardProps) {
  const {
    data,
    error,
    mutate: refetch,
  } = useHistory({ windowSize: "week", providerId });

  const lastEntry = last(data ?? []);

  const chartData = useMemo(() => {
    if (!data) {
      return [];
    }

    return data.map(
      (entry) =>
        ({
          ...entry,
          volume: Number(entry.volume),
          cumulativeTotal: Number(entry.cumulativeTotal),
        }) satisfies ChartEntry
    );
  }, [data]);

  const formatGiB = useCallback((value: unknown) => {
    return typeof value === "number" ||
      typeof value === "string" ||
      typeof value === "bigint"
      ? filesize(value, {
          standard: "iec",
          exponent: 3,
        })
      : String(value);
  }, []);

  const formatTiB = useCallback((value: unknown) => {
    return typeof value === "number" ||
      typeof value === "string" ||
      typeof value === "bigint"
      ? filesize(value, { standard: "iec", exponent: 4 })
      : String(value);
  }, []);

  const formatGiBAxis = useCallback((value: unknown) => {
    return typeof value === "number" ||
      typeof value === "string" ||
      typeof value === "bigint"
      ? filesize(value, {
          standard: "iec",
          exponent: 3,
          locale: "en",
          localeOptions: { notation: "compact" },
        })
      : String(value);
  }, []);

  const formatTiBAxis = useCallback((value: unknown) => {
    return typeof value === "number" ||
      typeof value === "string" ||
      typeof value === "bigint"
      ? filesize(value, {
          standard: "iec",
          exponent: 4,
          locale: "en",
          localeOptions: { notation: "compact" },
        })
      : String(value);
  }, []);

  const formatTooltipValue = useCallback(
    (value: unknown, name: number | string | undefined) => {
      switch (name) {
        case "volume":
          return formatGiB(value);
        case "cumulativeTotal":
          return formatTiB(value);
        default:
          return String(value);
      }
    },
    [formatGiB, formatTiB]
  );

  return (
    <ChartCard {...rest}>
      <ChartCardHeader>
        <ChartCardHeaderText>
          <CardTitle>Onboarded Data Over Time</CardTitle>
          <CardDescription>
            Data onboarded per week in GiB, with the running total in TiB.
          </CardDescription>
        </ChartCardHeaderText>

        <ChartCardHeaderExtra>
          <ChartCardHeaderExtraValue
            error={!!error}
            value={
              data
                ? lastEntry
                  ? formatTiB(lastEntry.cumulativeTotal)
                  : "-"
                : null
            }
          />
          <ChartCardHeaderExtraLabel>Total Today</ChartCardHeaderExtraLabel>
        </ChartCardHeaderExtra>
      </ChartCardHeader>

      <ChartCardContent className="h-[200px]">
        {!!error && <ChartErrorState onRefresh={refetch} />}
        {!data && !error && <BarChartSkeleton />}
        {!!data && !error && (
          <ChartContainer
            config={{
              volume: {
                label: "Weekly onboarded GiB (left)",
                color: "var(--chart-1)",
              },
              cumulativeTotal: {
                label: "Total TiB (right)",
                color: "var(--chart-2)",
              },
            }}
            className="aspect-auto h-[200px] w-full"
          >
            <Chart.ComposedChart accessibilityLayer data={chartData}>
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
                tickFormatter={formatGiBAxis}
                interval={0}
              />
              <Chart.YAxis
                yAxisId="total"
                width="auto"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                tickFormatter={formatTiBAxis}
                interval={0}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={formatTooltipLabel}
                    valueFormatter={formatTooltipValue}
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
                dataKey="cumulativeTotal"
                yAxisId="total"
                dot={false}
                stroke="var(--color-cumulativeTotal)"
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
