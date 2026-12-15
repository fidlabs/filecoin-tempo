"use client";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createAppColumnHelper, useAppTable } from "@/lib/app-table";
import { FcssProvidersList, fetchFcssProvidersList } from "@/lib/hyperion";
import { createFetcherHook } from "@/lib/swr/client";
import { QueryKeys } from "@/lib/swr";
import { cn, getServiceColor } from "@/lib/utils";
import type { OnChangeFn, PaginationState } from "@tanstack/react-table";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";
import { useCallback, type HTMLAttributes } from "react";
import { LocalDate } from "./local-date";
import { FcssProviderStatusBadge } from "./fcss-provider-status-badge";

type Item = FcssProvidersList["data"][number];
type PaginationHandler = OnChangeFn<PaginationState>;

export type FcssProvidersListCardProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
>;

const pageQueryParam = "clp";
const limitQueryParam = "cll";
const useProviders = createFetcherHook(
  fetchFcssProvidersList,
  QueryKeys.FCSS_PROVIDERS_LIST
);
const columnHelper = createAppColumnHelper<Item>();
const columns = columnHelper.columns([
  columnHelper.accessor("providerId", {
    header: "SP",
    cell: (info) => {
      const providerId = info.getValue();

      return (
        <div>
          <Link
            href={`/storage-providers/fcss/${providerId}`}
            className={cn(buttonVariants({ variant: "link" }), "p-0")}
          >
            {providerId}
          </Link>
        </div>
      );
    },
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => {
      return <FcssProviderStatusBadge status={info.getValue()} />;
    },
  }),
  columnHelper.accessor("lastDealAt", {
    header: () => <div className="text-right">Last Deal</div>,
    cell: (info) => {
      const date = info.getValue();
      const dateElement =
        date !== null ? (
          <LocalDate
            date={date}
            options={{ month: "short", day: "numeric", year: "numeric" }}
          />
        ) : (
          "-"
        );

      return <div className="text-right">{dateElement}</div>;
    },
  }),
  columnHelper.accessor("onboardedDatasetsCount", {
    header: () => <div className="text-right">Onboarded Datasets</div>,
    cell: (info) => {
      const count = info.getValue();
      return <div className="text-right">{count}</div>;
    },
  }),
]);

export function FcssProvidersListCard(props: FcssProvidersListCardProps) {
  const [page, setPage] = useQueryState(
    pageQueryParam,
    parseAsInteger.withDefault(1)
  );
  const [limit, setLimit] = useQueryState(
    limitQueryParam,
    parseAsInteger.withDefault(5)
  );

  const { data, error, isLoading } = useProviders({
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
    },
    onPaginationChange,
  });

  return (
    <Card {...props}>
      <CardHeader className="px-4">
        <CardTitle>
          <span style={{ color: getServiceColor("FCSS") }}>FCSS</span> Providers
        </CardTitle>
        <CardDescription>
          Select a provider to view it&apos;s details.
        </CardDescription>
      </CardHeader>
      <table.AppTable>
        <CardContent className="border-y px-0">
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
