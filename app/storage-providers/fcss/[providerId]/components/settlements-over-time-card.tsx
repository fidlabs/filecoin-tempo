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
import { createChartDateFormatter } from "@/lib/utils";
import { last } from "es-toolkit";
import { useMemo } from "react";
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

type ChartEntry = {
  date: string;
  grossVolume: number;
  grossTotal: number;
  netVolume: number;
  netTotal: number;
  fees: number;
};

export type SettlementsOverTimeCardProps = ChartCardProps & {
  providerId: string;
};

const Chart = createHorizontalChart<ChartEntry>()({
  ComposedChart,
  XAxis,
  YAxis,
  Bar,
  Line,
});
const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  compactDisplay: "short",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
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

function formatUsd(value: unknown): string {
  if (typeof value !== "number") return String(value);
  return usdFormatter.format(value);
}

export function SettlementsOverTimeCard({
  providerId,
  ...rest
}: SettlementsOverTimeCardProps) {
  const { data: grossData, error: grossError } = useFcssPaymentsHistory({
    windowSize: "month",
    providerId,
    netAmounts: false,
  });
  const { data: netData, error: netError } = useFcssPaymentsHistory({
    windowSize: "month",
    providerId,
    netAmounts: true,
  });
  const error = grossError || netError;

  const chartData = useMemo<ChartEntry[] | null>(() => {
    if (!grossData || !netData) return null;

    return grossData.map((grossEntry, index) => {
      const netEntry = netData[index];

      return {
        date: grossEntry.date,
        grossVolume: grossEntry.volumeUSD,
        grossTotal: grossEntry.cumulativeTotalUSD,
        netVolume: netEntry.volumeUSD,
        netTotal: netEntry.cumulativeTotalUSD,
        fees: grossEntry.volumeUSD - netEntry.volumeUSD,
      } satisfies ChartEntry;
    });
  }, [grossData, netData]);
  const lastItem = last(chartData ?? []);

  return (
    <ChartCard {...rest}>
      <ChartCardHeader>
        <ChartCardHeaderText>
          <CardTitle>Settlements Over Time</CardTitle>
          <CardDescription>
            Monthly settled deals values, with running total. Gross and net
            amounts.
          </CardDescription>
        </ChartCardHeaderText>

        <ChartCardHeaderExtra>
          <ChartCardHeaderExtraValue
            error={!!error}
            value={lastItem ? formatUsd(lastItem.grossTotal) : null}
          />
          <ChartCardHeaderExtraLabel>
            Gross Total Today
          </ChartCardHeaderExtraLabel>
        </ChartCardHeaderExtra>
      </ChartCardHeader>

      <ChartCardContent className="h-[200px]">
        {!!error && <ChartErrorState />}
        {!chartData && !error && <BarChartSkeleton />}
        {!!chartData && !error && (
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
            <Chart.ComposedChart
              accessibilityLayer
              data={chartData}
              barGap={-24}
            >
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
                tickFormatter={formatUsd}
                interval={0}
              />
              <Chart.YAxis
                yAxisId="total"
                width="auto"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                tickFormatter={formatUsd}
                interval={0}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={formatDate}
                    valueFormatter={formatUsd}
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
