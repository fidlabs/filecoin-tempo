"use client";

import { LocalDate } from "@/components/local-date";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useFcssDeals } from "@/hooks/use-fcss-deals";
import { createAppColumnHelper, useAppTable } from "@/lib/app-table";
import { FcssDealsList } from "@/lib/hyperion";
import type { OnChangeFn, PaginationState } from "@tanstack/react-table";
import { filesize } from "filesize";
import { parseAsInteger, useQueryState } from "nuqs";
import { useCallback, type HTMLAttributes } from "react";

type Item = FcssDealsList["data"][number];
type DealState = Item["dealState"];
type PaginationHandler = OnChangeFn<PaginationState>;

export type DealsStorageListCardProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  providerId: string;
};

const pageQueryParam = "dslp";
const limitQueryParam = "dsll";
const columnHelper = createAppColumnHelper<Item>();
const columns = columnHelper.columns([
  columnHelper.accessor("dealId", {
    header: "Deal #",
    cell: (info) => "#" + info.getValue(),
  }),
  columnHelper.accessor("dealState", {
    header: "Status",
    cell: (info) => {
      return <DealStateBadge state={info.getValue()} />;
    },
  }),
  columnHelper.accessor("isDataOnboarded", {
    header: "Onboarded",
    cell: (info) => {
      return info.getValue() ? "Yes" : "No";
    },
  }),
  columnHelper.accessor("dealSizeBytes", {
    header: () => <div className="text-right">Size</div>,
    cell: (info) => {
      const size = info.getValue();
      return (
        <div className="text-right tabular-nums">
          {filesize(size, { standard: "iec" })}
        </div>
      );
    },
  }),
  columnHelper.accessor("dealCreatedAt", {
    header: () => <div className="text-right">Proposal Date</div>,
    cell: (info) => {
      const date = info.getValue();
      return (
        <LocalDate
          className="block text-right"
          date={date}
          options={{ day: "numeric", month: "short", year: "numeric" }}
        />
      );
    },
  }),
]);

function getDealStateBadgeColor(state: DealState): string {
  switch (state) {
    case "PROPOSED":
    case "EXPIRED":
      return "bg-gray-200 text-gray-800";
    case "ACCEPTED":
      return "bg-yellow-200 text-yellow-800";
    case "REJECTED":
    case "EARLY_TERMINATED":
      return "bg-red-200 text-red-800";
    case "ACTIVE":
      return "bg-green-200 text-green-800";
    case "FINALIZED":
      return "bg-blue-200 text-blue-800";
  }
}

function getDealStateBadgeText(state: DealState): string {
  switch (state) {
    case "PROPOSED":
      return "Proposed";
    case "ACCEPTED":
      return "Accepted";
    case "REJECTED":
      return "Rejected";
    case "EXPIRED":
      return "Expired";
    case "ACTIVE":
      return "Active";
    case "FINALIZED":
      return "Finalized";
    case "EARLY_TERMINATED":
      return "Early Terminated";
  }
}

function DealStateBadge({ state }: { state: DealState }) {
  return (
    <Badge className={getDealStateBadgeColor(state)}>
      {getDealStateBadgeText(state)}
    </Badge>
  );
}

export function DealsStorageListCard({
  providerId,
  ...rest
}: DealsStorageListCardProps) {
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
