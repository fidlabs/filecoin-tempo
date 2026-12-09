"use client";

import { LocalDate } from "@/components/local-date";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useFcssDeals } from "@/hooks/use-fcss-deals";
import { createAppColumnHelper, useAppTable } from "@/lib/app-table";
import { createFilecoinPayRailUrl } from "@/lib/filecoin-pay";
import { FcssDealsList } from "@/lib/hyperion";
import { cn, divideBigInt } from "@/lib/utils";
import type { OnChangeFn, PaginationState } from "@tanstack/react-table";
import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";
import { useCallback, type HTMLAttributes } from "react";

type Item = FcssDealsList["data"][number];
type RailState = NonNullable<Item["railState"]>;
type PaginationHandler = OnChangeFn<PaginationState>;

export type DealsEconomicsListCardProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  providerId: string;
};

const pageQueryParam = "delp";
const limitQueryParam = "dell";
const columnHelper = createAppColumnHelper<Item>();
const columns = columnHelper.columns([
  columnHelper.accessor("dealId", {
    header: "Deal #",
    cell: (info) => "#" + info.getValue(),
  }),
  columnHelper.accessor("railId", {
    header: "Raild ID",
    cell: (info) => {
      const railId = info.getValue();
      if (railId === null) return "No rail";

      return (
        <Link
          href={createFilecoinPayRailUrl({ railId })}
          target="_blank"
          className={cn(
            buttonVariants({ variant: "link" }),
            "p-0 text-inherit"
          )}
        >
          {railId}
          <ArrowUpRightIcon className="h-4 w-4" />
        </Link>
      );
    },
  }),
  columnHelper.accessor("railState", {
    header: "Rail State",
    cell: (info) => {
      const state = info.getValue();
      return state === null ? "No rail" : <RailStateBadge state={state} />;
    },
  }),
  columnHelper.accessor("predictedDealRevenueWei", {
    header: () => <div className="text-right">Predicted Revenue</div>,
    cell: (info) => {
      const { tokenDecimals, tokenSymbol } = info.row.original;
      if (tokenDecimals === null || tokenSymbol === null)
        return <div className="text-right">No rail</div>;

      const value = divideBigInt(
        info.getValue(),
        10n ** BigInt(tokenDecimals),
        tokenDecimals
      );
      const formatter = new Intl.NumberFormat(undefined, {
        useGrouping: true,
        maximumFractionDigits: Math.min(tokenDecimals, 6),
      });

      return (
        <div className="text-right tabular-nums">
          {formatter.format(value)} {tokenSymbol}
        </div>
      );
    },
  }),
  columnHelper.accessor("settlementsCount", {
    header: () => <div className="text-right">Settlements</div>,
    cell: (info) => {
      return <div className="text-right tabular-nums">{info.getValue()}</div>;
    },
  }),
  columnHelper.accessor("lastSettlementAt", {
    header: "Last Settlement",
    cell: (info) => {
      const date = info.getValue();
      return date === null ? (
        "No Settlements"
      ) : (
        <LocalDate
          date={date}
          options={{ day: "numeric", month: "short", year: "numeric" }}
        />
      );
    },
  }),
  columnHelper.accessor("dealCreatedAt", {
    header: "Proposal Date",
    cell: (info) => {
      const date = info.getValue();
      return (
        <LocalDate
          date={date}
          options={{ day: "numeric", month: "short", year: "numeric" }}
        />
      );
    },
  }),
]);

function getDealStateBadgeColor(state: RailState): string {
  switch (state) {
    case "idle":
    case "terminated":
      return "bg-gray-200 text-gray-800";
    case "active":
      return "bg-green-200 text-green-800";
    case "finalized":
      return "bg-blue-200 text-blue-800";
  }
}

function RailStateBadge({ state }: { state: RailState }) {
  return (
    <Badge className={cn(getDealStateBadgeColor(state), "capitalize")}>
      {state}
    </Badge>
  );
}

export function DealsEconomicsListCard({
  providerId,
  ...rest
}: DealsEconomicsListCardProps) {
  const [page, setPage] = useQueryState(
    pageQueryParam,
    parseAsInteger.withDefault(1)
  );
  const [limit, setLimit] = useQueryState(
    limitQueryParam,
    parseAsInteger.withDefault(5)
  );

  const { data, error, isLoading } = useFcssDeals({
    providerId,
    activeOnly: true,
    page,
    limit,
  });

  const onPaginationChange = useCallback<PaginationHandler>(
    (updaterOrValue) => {
      const { pageIndex, pageSize } =
        typeof updaterOrValue === "function"
          ? updaterOrValue({ pageIndex: page - 1, pageSize: limit })
          : updaterOrValue;

      setPage(pageIndex + 1);
      setLimit(pageSize);
    },
    [limit, page, setLimit, setPage]
  );

  const table = useAppTable({
    columns,
    data: data?.data ?? [],
    rowCount: data ? Number(data.pagination?.totalCount) : undefined,
    state: {
      pagination: {
        pageIndex: page - 1,
        pageSize: limit,
      },
      sorting: [{ id: "deal_id", desc: false }],
    },
    onPaginationChange,
  });

  return (
    <Card {...rest}>
      <CardHeader className="px-4">
        <CardTitle>Deals</CardTitle>
      </CardHeader>
      <table.AppTable>
        <CardContent className="border-b px-0">
          <table.Content
            className="border-0 [&_th:first-child,&_td:first-child]:pl-4 [&_th:last-child,&_td:last-child]:pr-4"
            error={error}
            loading={isLoading}
          />
        </CardContent>
        <CardFooter className="flex items-center justify-end gap-4">
          <table.RowCount />
          <table.SimplePagination />
        </CardFooter>
      </table.AppTable>
    </Card>
  );
}
