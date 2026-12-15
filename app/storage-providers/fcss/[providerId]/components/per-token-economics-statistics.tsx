"use client";

import {
  ServiceKpiCard,
  ServiceKpiCardContent,
  ServiceKpiCardHeading,
  ServiceKpiCardValue,
} from "@/components/service-kpi-card";
import { TokenValue as TokenValueDisplay } from "@/components/token-value";
import { CardHeader } from "@/components/ui/card";
import { useFcssProviderEconomicsStatistics } from "@/hooks/use-fcss-provider-economics-statistics";
import type { TokenValue } from "@/lib/hyperion";
import { cn } from "@/lib/utils";
import { type ComponentProps, useMemo } from "react";

type Item = {
  address: string;
  symbol: string;
  decimals: number;
  totalRevenue: bigint;
  predictedRevenue: bigint;
  totalSettled: bigint;
};

export type PerTokenEconomicsStatisticsProps = ComponentProps<"div"> & {
  providerId: string;
};

const formatOptions: Intl.NumberFormatOptions = {
  maximumFractionDigits: 2,
  notation: "compact",
};

export function PerTokenEconomicsStatistics({
  className,
  providerId,
  ...rest
}: PerTokenEconomicsStatisticsProps) {
  const { data, error, isValidating } = useFcssProviderEconomicsStatistics(
    { providerId },
    { suspense: true, keepPreviousData: true }
  );

  const items = useMemo(() => {
    if (!data) return [];

    return data.totalRevenueByToken.flatMap<Item>((totalRevenue) => {
      const predicate = (candidate: TokenValue) =>
        candidate.address === totalRevenue.address;
      const predictedRevenue = data.predictedRevenueByToken.find(predicate);
      if (!predictedRevenue) return [];

      const totalSettled = data.totalSettledByToken.find(predicate);
      if (!totalSettled) return [];

      return {
        address: totalRevenue.address,
        symbol: totalRevenue.symbol,
        decimals: totalRevenue.decimals,
        totalRevenue: totalRevenue.value,
        predictedRevenue: predictedRevenue.value,
        totalSettled: totalSettled.value,
      };
    });
  }, [data]);

  return (
    <div {...rest} className={cn("grid gap-4 xl:grid-cols-2", className)}>
      {items.map((item) => (
        <div key={item.address} className="xl:last:odd:col-span-2">
          <h3 className="mb-1 font-semibold text-muted-foreground">
            {item.symbol} Revenue
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <ServiceKpiCard>
              <CardHeader>
                <ServiceKpiCardHeading>
                  Total {item.symbol} Revenue
                </ServiceKpiCardHeading>
              </CardHeader>
              <ServiceKpiCardContent>
                <ServiceKpiCardValue
                  className="truncate"
                  error={!!error}
                  value={
                    isValidating ? null : (
                      <TokenValueDisplay
                        value={item.totalRevenue}
                        decimals={item.decimals}
                        symbol={item.symbol}
                        formatOptions={formatOptions}
                      />
                    )
                  }
                />
              </ServiceKpiCardContent>
            </ServiceKpiCard>

            <ServiceKpiCard>
              <CardHeader>
                <ServiceKpiCardHeading>
                  Predicted {item.symbol} Revenue
                </ServiceKpiCardHeading>
              </CardHeader>
              <ServiceKpiCardContent>
                <ServiceKpiCardValue
                  className="truncate"
                  error={!!error}
                  value={
                    isValidating ? null : (
                      <TokenValueDisplay
                        value={item.predictedRevenue}
                        decimals={item.decimals}
                        symbol={item.symbol}
                        formatOptions={formatOptions}
                      />
                    )
                  }
                />
              </ServiceKpiCardContent>
            </ServiceKpiCard>

            <ServiceKpiCard>
              <CardHeader>
                <ServiceKpiCardHeading>
                  Total {item.symbol} Settled
                </ServiceKpiCardHeading>
              </CardHeader>
              <ServiceKpiCardContent>
                <ServiceKpiCardValue
                  className="truncate"
                  error={!!error}
                  value={
                    isValidating ? null : (
                      <TokenValueDisplay
                        value={item.totalSettled}
                        decimals={item.decimals}
                        symbol={item.symbol}
                        formatOptions={formatOptions}
                      />
                    )
                  }
                />
              </ServiceKpiCardContent>
            </ServiceKpiCard>
          </div>
        </div>
      ))}
    </div>
  );
}
