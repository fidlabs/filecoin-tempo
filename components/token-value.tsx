import { divideBigInt, formatBigIntSpaced } from "@/lib/utils";
import { useMemo } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export type TokenValueProps = {
  baseUnitName?: string;
  decimals: number;
  formatOptions?: Intl.NumberFormatOptions;
  locale?: string;
  symbol: string;
  value: bigint;
};

export function TokenValue({
  baseUnitName,
  decimals,
  formatOptions,
  locale,
  symbol,
  value,
}: TokenValueProps) {
  const formatter = useMemo(() => {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 6,
      useGrouping: true,
      ...formatOptions,
    });
  }, [formatOptions, locale]);

  const decimalValue = divideBigInt(value, 10n ** BigInt(decimals), decimals);

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span className="tabular-nums underline decoration-dotted decoration-1 underline-offset-4">
            {formatter.format(decimalValue)} {symbol}
          </span>
        }
      />
      <TooltipContent side="bottom">
        <p className="tabular-nums">
          {formatBigIntSpaced(value)} {baseUnitName ?? `${symbol} base units`}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
