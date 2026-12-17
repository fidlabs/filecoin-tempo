"use client";

import { ClientWalletStatusBadge } from "@/components/client-wallet-status-badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useServiceTypeContext } from "@/hooks/use-service-type-context";
import { createAppColumnHelper, useAppTable } from "@/lib/app-table";
import { fetchClientsList, type ClientsList } from "@/lib/hyperion";
import { QueryKeys } from "@/lib/swr";
import { createFetcherHook } from "@/lib/swr/client";
import {
  cn,
  serviceToHyperionResponseServiceKey,
  serviceToHyperionService,
  shortenAddress,
} from "@/lib/utils";
import type { OnChangeFn, PaginationState } from "@tanstack/react-table";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";
import { useCallback, useEffect, useMemo, type HTMLAttributes } from "react";

type Item = ClientsList["data"][number];
type PaginationHandler = OnChangeFn<PaginationState>;

export type ClientsListCardProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
>;

const pageQueryParam = "clp";
const limitQueryParam = "cll";
const useClientsList = createFetcherHook(
  fetchClientsList,
  QueryKeys.CLIENTS_LIST
);
const columnHelper = createAppColumnHelper<Item>();

export function ClientsListCard(props: ClientsListCardProps) {
  const { serviceType } = useServiceTypeContext();
  const [page, setPage] = useQueryState(
    pageQueryParam,
    parseAsInteger.withDefault(1)
  );
  const [limit, setLimit] = useQueryState(
    limitQueryParam,
    parseAsInteger.withDefault(10)
  );

  const { data, error, isLoading } = useClientsList({
    service: serviceToHyperionService(serviceType),
    page,
    limit,
  });

  const columns = useMemo(() => {
    return columnHelper.columns([
      columnHelper.accessor("clientAddress", {
        header: "Wallet",
        cell: (info) => {
          const address = info.getValue();

          return (
            <div>
              <Link
                href={`/clients/${address}`}
                className={cn(buttonVariants({ variant: "link" }), "p-0")}
              >
                {shortenAddress(address)}
              </Link>
            </div>
          );
        },
      }),
      columnHelper.accessor(
        `datasetsCount.${serviceToHyperionResponseServiceKey(serviceType)}`,
        {
          header: `${serviceType === "all" ? "" : serviceType + " "}Datasets`,
          cell: (info) => info.getValue() ?? "N/A",
        }
      ),
      columnHelper.accessor("walletStatus", {
        header: "Filecoin Pay Wallet",
        cell: (info) => {
          return <ClientWalletStatusBadge walletStatus={info.getValue()} />;
        },
      }),
    ]);
  }, [serviceType]);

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

  useEffect(() => {
    setPage(1);
  }, [serviceType, setPage]);

  return (
    <Card {...props}>
      <CardHeader className="px-4">
        <CardTitle>Clients List</CardTitle>
        <CardDescription>
          Click on a wallet address to view details.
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
          <table.PageSizeSelect options={[10, 25, 50, 100]} />
          <table.SimplePagination />
        </CardFooter>
      </table.AppTable>
    </Card>
  );
}
