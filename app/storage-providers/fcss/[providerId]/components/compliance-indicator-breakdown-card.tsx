"use client";

import {
  ChartCard,
  ChartCardContent,
  ChartCardHeader,
  ChartCardHeaderText,
  ChartCardProps,
} from "@/components/chart-card";
import { ChartErrorState } from "@/components/chart-error-state";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useFcssProviderComplianceStatistics } from "@/hooks/use-fcss-provider-compliace-statistics";
import { FcssProviderComplianceStatistics } from "@/lib/hyperion";
import { Fragment } from "react";

export type ComplianceIndicatorBreakdownCardProps = ChartCardProps & {
  providerId: string;
};

type Indicator =
  keyof FcssProviderComplianceStatistics["nonCompliantDealsCountByIndicator"];

const indicators = [
  "retrievability",
  "latency",
  "bandwidth",
  "indexing",
] satisfies Indicator[];

export function ComplianceIndicatorBreakdownCard({
  providerId,
  ...rest
}: ComplianceIndicatorBreakdownCardProps) {
  const { data, error } = useFcssProviderComplianceStatistics({ providerId });
  const hideBreakdown = data && data.nonCompliantDealsCount === 0;

  return (
    <ChartCard {...rest}>
      <ChartCardHeader className="border-0">
        <ChartCardHeaderText>
          <CardTitle>Non-Compliance By Indicator</CardTitle>
          <CardDescription>
            How many of the{" "}
            {data && data.nonCompliantDealsCount > 0
              ? `${data.nonCompliantDealsCount} `
              : ""}
            non-compliant deals fall short on each indicator. Each deal can fall
            short on more than one.
          </CardDescription>
        </ChartCardHeaderText>
      </ChartCardHeader>
      <ChartCardContent className="h-[128px] px-6 pb-4">
        {!!error && <ChartErrorState />}
        {!error && !hideBreakdown && (
          <div className="grid grid-cols-[6.5rem_minmax(0,1fr)_3.5rem] items-center gap-x-3 gap-y-4 text-xs">
            {indicators.map((indicator) => {
              const count =
                data?.nonCompliantDealsCountByIndicator[indicator] ?? 0;

              return (
                <Fragment key={indicator}>
                  <span className="truncate capitalize">
                    {data ? (
                      indicator
                    ) : (
                      <Skeleton as="span" className="h-lh w-20" />
                    )}
                  </span>

                  {data ? (
                    <Progress
                      className="[&_[data-slot=progress-track]]:h-3"
                      value={(count / data.nonCompliantDealsCount) * 100}
                    />
                  ) : (
                    <Skeleton className="h-3" />
                  )}

                  <span>
                    {data ? (
                      `${count} of ${data.nonCompliantDealsCount}`
                    ) : (
                      <Skeleton as="span" className="h-lh w-12" />
                    )}
                  </span>
                </Fragment>
              );
            })}
          </div>
        )}
        {!error && !!data && hideBreakdown && (
          <div className="flex h-full flex-col items-center justify-center">
            <p className="text-center text-muted-foreground">
              There are no non-compliant deals for this storage provider.
            </p>
          </div>
        )}
      </ChartCardContent>
    </ChartCard>
  );
}
