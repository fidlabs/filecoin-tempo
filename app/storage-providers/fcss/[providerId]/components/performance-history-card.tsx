"use client";

import { BarChartSkeleton } from "@/components/bar-chart-skeleton";
import {
  ChartCard,
  ChartCardContent,
  ChartCardHeader,
  ChartCardHeaderText,
} from "@/components/chart-card";
import { ChartErrorState } from "@/components/chart-error-state";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { fetchFcssSliComplianceHistory } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";
import { createChartDateFormatter } from "@/lib/utils";
import { useMemo, type ComponentProps } from "react";
import {
  CartesianGrid,
  createHorizontalChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

type ChartEntry = {
  date: string;
  value: number;
};

export type PerformanceHistoryCardProps = ComponentProps<typeof Card> & {
  providerId: string;
};

const useHistory = createFetcherHook(
  fetchFcssSliComplianceHistory,
  QueryKeys.FCSS_SLI_COMPLIANCE_HISTORY
);
const Chart = createHorizontalChart<ChartEntry>()({
  LineChart,
  XAxis,
  YAxis,
  Line,
});
const config = {
  value: {
    label: "Compliant Deals (%)",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;
const percentageFormatter = new Intl.NumberFormat(undefined, {
  style: "percent",
  maximumFractionDigits: 1,
});
const formatDate = createChartDateFormatter({ windowSize: "month" });

function formatPercentage(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value !== "number") return String(value);

  return percentageFormatter.format(value);
}

export function PerformanceHistoryCard({
  providerId,
  ...rest
}: PerformanceHistoryCardProps) {
  const {
    data,
    error,
    mutate: refresh,
  } = useHistory({
    windowSize: "month",
    providerId,
  });

  const chartData = useMemo<ChartEntry[]>(() => {
    if (!data || error) return [];

    return data.map((item) => {
      return {
        date: item.date,
        value: item.compliant.dealsPercentage,
      } satisfies ChartEntry;
    });
  }, [data, error]);

  return (
    <ChartCard {...rest}>
      <ChartCardHeader className="border-b">
        <ChartCardHeaderText>
          <CardTitle>Performance History</CardTitle>
          <CardDescription>
            Share of active deals that are compliant, by month.
          </CardDescription>
        </ChartCardHeaderText>
      </ChartCardHeader>
      <ChartCardContent className="h-[200px]">
        {!!error && <ChartErrorState onRefresh={refresh} />}
        {!data && !error && <BarChartSkeleton />}
        {!!data && !error && (
          <ChartContainer
            config={config}
            className="aspect-auto h-[200px] w-full"
          >
            <Chart.LineChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <Chart.XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={formatDate}
              />
              <Chart.YAxis
                width="auto"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                interval={0}
                domain={[0, 1]}
                tickFormatter={formatPercentage}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={formatDate}
                    valueFormatter={formatPercentage}
                  />
                }
              />

              <Line
                dataKey="value"
                dot={false}
                stroke="var(--color-value)"
                strokeWidth={2}
                animationDuration={250}
              />
            </Chart.LineChart>
          </ChartContainer>
        )}
      </ChartCardContent>
    </ChartCard>
  );
}
