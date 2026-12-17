import Loading from "@/app/loading";
import { Container } from "@/components/container";
import { ExplorerActionsMenu } from "@/components/explorer-actions-menu";
import { Header } from "@/components/header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { fetchClientDetails } from "@/lib/hyperion";
import { QueryKeys } from "@/lib/swr";
import { createPreloader } from "@/lib/swr/server";
import { shortenAddress } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";
import { SWRConfig } from "swr";
import { AverageSlaCard } from "./components/average-sla-card";
import { DatasetsCountCard } from "./components/datasets-count-card";
import { DetailsCard } from "./components/details-card";
import { FcssSlaOverTimeCard } from "./components/fcss-sla-over-time-card";
import { SpendingsPertTokenCards } from "./components/spendings-per-token-cards";
import { StablecoinsSpentCard } from "./components/stablecoins-spent-card";
import { WalletStatusBadge } from "./components/wallet-status-badge";

type Props = {
  params: Promise<{
    clientAddress: string;
  }>;
};

export const instant = false;

const preloadClientDetails = createPreloader(
  fetchClientDetails,
  QueryKeys.CLIENT_DETAILS
);

export default async function ClientPage({ params }: Props) {
  const { clientAddress } = await params;
  const cacheData = {
    ...preloadClientDetails({ clientAddress }),
  };

  return (
    <SWRConfig value={{ cacheData }}>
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
                    <BreadcrumbLink render={<Link href="/clients" />}>
                      Clients
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {shortenAddress(clientAddress)}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <div>
                <div className="flex flex-wrap items-center gap-x-4">
                  <h1 className="flex max-w-2xl items-center gap-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                    {shortenAddress(clientAddress)}
                    <ExplorerActionsMenu
                      input={clientAddress}
                      variant="address"
                      triggerButtonSize="icon-lg"
                    />
                  </h1>
                  <WalletStatusBadge
                    clientAddress={clientAddress}
                    className="my-2"
                  />
                </div>
                <p className="max-w-xl text-muted-foreground">
                  Client overview.
                </p>
              </div>

              <DetailsCard clientAddress={clientAddress} />

              <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
                <DatasetsCountCard clientAddress={clientAddress} />
                <AverageSlaCard clientAddress={clientAddress} />
                <StablecoinsSpentCard clientAddress={clientAddress} />
                <SpendingsPertTokenCards clientAddress={clientAddress} />
              </div>

              <div className="grid lg:grid-cols-2">
                <FcssSlaOverTimeCard
                  className="lg:last:odd:col-span-2"
                  clientAddress={clientAddress}
                />
              </div>
            </Container>
          </main>
        </div>
      </Suspense>
    </SWRConfig>
  );
}
