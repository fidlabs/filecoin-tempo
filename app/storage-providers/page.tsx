import { Container } from "@/components/container";
import { FcssProvidersListCard } from "@/components/fcss-providers-list-card";
import { Header } from "@/components/header";
import { HistoryPeriodContextProvider } from "@/components/history-period-context";
import { HistoryPeriodTabs } from "@/components/history-period-tabs";
import { PeriodChartResolutionInfo } from "@/components/period-chart-resolution-info";
import { ServiceTypeContextProvider } from "@/components/service-type-context";
import { ServiceTypeTabs } from "@/components/service-type-tabs";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { supportedServices } from "@/lib/constants";
import {
  fetchFcssPaymentsHistory,
  fetchStorageProvidersStatistics,
} from "@/lib/hyperion";
import { QueryKeys } from "@/lib/swr";
import { createPreloader } from "@/lib/swr/server";
import { periodToHyperionWindowSize } from "@/lib/utils";
import { last } from "es-toolkit";
import Link from "next/link";
import { createLoader, type SearchParams } from "nuqs/server";
import { Suspense } from "react";
import { SWRConfig } from "swr";
import Loading from "../loading";
import { ActiveProvidersCard } from "./components/active-providers-card";
import { ActiveProvidersOverTimeCard } from "./components/active-providers-over-time-card";
import { AverageSlaCard } from "./components/average-sla-card";
import { EarningsCards } from "./components/earnings-cards";
import { EarningsOverTimeCards } from "./components/earnings-over-time-cards";
import { ProvidersOverTimeCard } from "./components/providers-over-time-card";
import { TotalProvidersCard } from "./components/total-providers-card";
import { historyPeriodParser } from "@/lib/nuqs";

type Props = {
  searchParams: Promise<SearchParams>;
};

export const instant = false;

const loadSearchParams = createLoader({
  period: historyPeriodParser,
});

const preloadStatistics = createPreloader(
  fetchStorageProvidersStatistics,
  QueryKeys.STORAGE_PROVIDERS_STATISTICS
);
const preloadPayments = createPreloader(
  fetchFcssPaymentsHistory,
  QueryKeys.FCSS_PAYMENTS_HISTORY
);

export default async function StorageProvidersPage({ searchParams }: Props) {
  const { period } = await loadSearchParams(searchParams);

  const cacheData = {
    ...preloadStatistics({ period }),
    ...preloadPayments({
      windowSize: periodToHyperionWindowSize(period),
      netAmounts: true,
    }),
  };

  return (
    <SWRConfig value={{ cacheData }}>
      <HistoryPeriodContextProvider>
        <ServiceTypeContextProvider>
          <Suspense fallback={<Loading />}>
            <div className="min-h-svh">
              <Header />

              <main>
                <Container className="flex flex-col gap-8 pt-8 pb-16">
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink render={<Link href="/" />}>
                          Home
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Storage Providers</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>

                  <div>
                    <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                      Storage Providers
                    </h1>
                    <p className="max-w-xl text-muted-foreground">
                      Providers counts, earnings and SLA across{" "}
                      {createServicesString(supportedServices)}.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <HistoryPeriodTabs />
                    <ServiceTypeTabs />
                    <PeriodChartResolutionInfo />
                  </div>

                  <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
                    <TotalProvidersCard />
                    <ActiveProvidersCard />
                    <AverageSlaCard />
                    <EarningsCards />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <ProvidersOverTimeCard className="col-span-2" />
                    <ActiveProvidersOverTimeCard className="col-span-2" />
                    <EarningsOverTimeCards className="col-span-2" />
                    <FcssProvidersListCard className="col-span-2" />
                  </div>
                </Container>
              </main>
            </div>
          </Suspense>
        </ServiceTypeContextProvider>
      </HistoryPeriodContextProvider>
    </SWRConfig>
  );
}

function createServicesString(input: string[]): string {
  if (input.length > 1) {
    return input.slice(0, -1).join(", ") + " and " + last(input);
  }

  return input[0];
}
