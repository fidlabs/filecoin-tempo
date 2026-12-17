"use client";

import { BarChartSkeleton } from "@/components/bar-chart-skeleton";
import {
  ChartCard,
  ChartCardContent,
  ChartCardHeader,
  ChartCardHeaderText,
  ChartCardProps,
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
import { useClientDetails } from "@/hooks/use-client-details";
import { fetchFcssClientSlaHistory } from "@/lib/hyperion";
import { QueryKeys } from "@/lib/swr";
import { createFetcherHook } from "@/lib/swr/client";
import { createChartDateFormatter } from "@/lib/utils";
import { head } from "es-toolkit";
import { ReactElement, useMemo } from "react";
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
  averageSla: number;
  belowTargetPercentage: number;
  slaTarget: number;
};

export type FcssSlaOverTimeCardProps = ChartCardProps & {
  clientAddress: string;
};

const useHistory = createFetcherHook(
  fetchFcssClientSlaHistory,
  QueryKeys.FCSS_CLIENT_SLA_HISTORY
);
const Chart = createHorizontalChart<ChartEntry>()({
  LineChart,
  XAxis,
  YAxis,
  Line,
});
const formatDate = createChartDateFormatter({ windowSize: "month" });
const yAxisTickFormatter = new Intl.NumberFormat(undefined, {
  style: "percent",
  maximumFractionDigits: 0,
});
const valueFormatter = new Intl.NumberFormat(undefined, {
  style: "percent",
  maximumFractionDigits: 2,
});

function formatValue(value: unknown): string {
  if (value === null) return "-";
  if (typeof value !== "number") return String(value);
  return valueFormatter.format(value);
}

function ServiceCheck({
  children,
  clientAddress,
}: Pick<FcssSlaOverTimeCardProps, "clientAddress"> & {
  children: ReactElement;
}) {
  const { data, error } = useClientDetails(
    { clientAddress },
    { suspense: true }
  );
  if (!error && !!data && !data.servicesUsed.fcss) return null;
  return children;
}

function Card({ clientAddress, ...rest }: FcssSlaOverTimeCardProps) {
  const {
    data,
    error,
    mutate: refresh,
  } = useHistory({
    clientAddress,
    period: "all",
    windowSize: "month",
  });

  const slaTarget = head(data ?? [])?.slaTarget ?? null;

  const chartData = useMemo<ChartEntry[]>(() => {
    if (!data || slaTarget === null) return [];

    return data.map<ChartEntry>((item) => {
      return {
        date: item.date,
        averageSla: item.averageSla ?? Number.NaN,
        belowTargetPercentage: item.dealsBelowTargetPercentage ?? Number.NaN,
        slaTarget,
      };
    });
  }, [data, slaTarget]);

  return (
    <ChartCard {...rest}>
      <ChartCardHeader className="flex flex-col items-stretch border-b p-0! sm:flex-row">
        <ChartCardHeaderText>
          <CardTitle>FCSS SLA Over Time</CardTitle>
          <CardDescription>
            Average SLA across this client&apos;s FCSS deals, against the
            target.
          </CardDescription>
        </ChartCardHeaderText>
      </ChartCardHeader>
      <ChartCardContent className="h-[200px]">
        {!!error && <ChartErrorState onRefresh={refresh} />}
        {!data && !error && <BarChartSkeleton />}
        {!!data && !error && (
          <ChartContainer
            config={{
              slaTarget: {
                label: "SLA Target",
                color: "var(--chart-1)",
              },
              averageSla: {
                label: "Average SLA (left)",
                color: "var(--chart-2)",
              },
              belowTargetPercentage: {
                label: "Deals Below Target (right)",
                color: "var(--color-orange-500)",
              },
            }}
            className="aspect-auto h-[200px] w-full"
          >
            <Chart.ComposedChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} yAxisId="increase" />
              <Chart.XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={formatDate}
              />
              <Chart.YAxis
                yAxisId="left"
                width="auto"
                orientation="left"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                interval={0}
                tickFormatter={yAxisTickFormatter.format}
              />
              <Chart.YAxis
                yAxisId="right"
                width="auto"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                tickFormatter={yAxisTickFormatter.format}
                interval={0}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={formatDate}
                    valueFormatter={formatValue}
                  />
                }
              />
              <ChartLegend
                content={<ChartLegendContent className="justify-start" />}
              />

              <Chart.Line
                dataKey="slaTarget"
                yAxisId="left"
                dot={false}
                stroke="var(--color-slaTarget)"
                strokeWidth={1}
                strokeDasharray="4 6"
                animationDuration={250}
              />

              <Chart.Line
                dataKey="belowTargetPercentage"
                yAxisId="right"
                dot={false}
                stroke="var(--color-belowTargetPercentage)"
                strokeWidth={2}
                animationDuration={250}
              />

              <Chart.Line
                dataKey="averageSla"
                yAxisId="left"
                dot={false}
                stroke="var(--color-averageSla)"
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

export function FcssSlaOverTimeCard(props: FcssSlaOverTimeCardProps) {
  return (
    <ServiceCheck clientAddress={props.clientAddress}>
      <Card {...props} />
    </ServiceCheck>
  );
}
