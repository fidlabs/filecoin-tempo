import Loading from "@/app/loading";
import { BackToTopButton } from "@/components/back-to-top-button";
import { Container } from "@/components/container";
import { ExplorerActionsMenu } from "@/components/explorer-actions-menu";
import { FcssProviderStatusBadge } from "@/components/fcss-provider-status-badge";
import { Header } from "@/components/header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import {
  fetchFcssPaymentsHistory,
  fetchFcssProviderEconomicsStatistics,
  fetchFcssProvidersList,
} from "@/lib/hyperion";
import { QueryKeys } from "@/lib/swr";
import { createPreloader } from "@/lib/swr/server";
import { cn, getServiceColor } from "@/lib/utils";
import { head } from "es-toolkit";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PropsWithChildren, Suspense } from "react";
import { SWRConfig } from "swr";
import { ActiveDealsCard } from "./components/active-deals-card";
import { ActiveRailsCard } from "./components/active-rails-card";
import { CommittedSpaceCard } from "./components/committed-space-card";
import { ComplianceIndicatorBreakdownCard } from "./components/compliance-indicator-breakdown-card";
import { CompliantDealsCard } from "./components/compliant-deals-card";
import { CompliantDealsPercentageCard } from "./components/compliant-deals-percentage-card";
import { DealsEconomicsListCard } from "./components/deals-economics-list-card";
import { DealsStorageListCard } from "./components/deals-storage-list-card";
import { LastSettlementCard } from "./components/last-settlement-card";
import { NonCompliantDealsCard } from "./components/non-compliant-deals-card";
import { OnboardedDataOverTimeCard } from "./components/onboarded-data-over-time-card";
import { OnboardedDataSizeCard } from "./components/onboarded-data-size-card";
import { OnboardedDealsCard } from "./components/onboarded-deals-card";
import { PendingSpaceCard } from "./components/pending-space-card";
import { PerTokenEconomicsStatistics } from "./components/per-token-economics-statistics";
import { PerformanceHistoryCard } from "./components/performance-history-card";
import { PredictedStablecoinRevenueCard } from "./components/predicted-stablecoin-revenue-card";
import { SettlementsOverTimeCards } from "./components/settlements-over-time-cards";
import { TotalDealsCard } from "./components/total-deals-card";
import { TotalRailsCard } from "./components/total-rails-card";
import { TotalSpaceCard } from "./components/total-space-card";
import { TotalStablecoinRevenueCard } from "./components/total-stablecoin-revenue-card";
import { TotalStablecoinSettledCard } from "./components/total-stablecoin-settled-card";
import { UnknownDealsCard } from "./components/unknown-deals-card";

type Props = {
  params: Promise<{
    providerId: string;
  }>;
};

export const instant = false;
const preloadEconomicsStatistics = createPreloader(
  fetchFcssProviderEconomicsStatistics,
  QueryKeys.FCSS_PROVIDER_ECONOMICS_STATISTICS
);
const preloadPayments = createPreloader(
  fetchFcssPaymentsHistory,
  QueryKeys.FCSS_PAYMENTS_HISTORY
);

enum Section {
  STORAGE = "storage",
  SLI_PERFORMANCE = "performance",
  ECONOMICS = "economics",
}

function SectionButton({
  children,
  section,
}: PropsWithChildren<{ section: Section }>) {
  return (
    <Button
      variant="outline"
      nativeButton={false}
      render={<Link href={`#${section}`} />}
    >
      {children}
    </Button>
  );
}

export default async function FcssProviderPage({ params }: Props) {
  const { providerId } = await params;
  const matchingProviders = await fetchFcssProvidersList({
    providerId,
    limit: 1,
    page: 1,
  });
  const provider = head(matchingProviders.data);

  if (!provider) {
    redirect("/404");
  }

  const cacheData = {
    ...preloadEconomicsStatistics({ providerId }),
    ...preloadPayments({
      providerId,
      windowSize: "month",
      netAmounts: false,
    }),
    ...preloadPayments({
      providerId,
      windowSize: "month",
      netAmounts: true,
    }),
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
                    <BreadcrumbLink render={<Link href="/storage-providers" />}>
                      Storage Providers
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{providerId}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <header>
                <div className="flex items-center gap-4">
                  <h1 className="flex max-w-2xl items-center gap-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                    {providerId}
                    <ExplorerActionsMenu
                      input={providerId}
                      variant="address"
                      triggerButtonSize="icon-lg"
                    />
                  </h1>
                  <FcssProviderStatusBadge status={provider.status} />
                  <span
                    className="font-semibold"
                    style={{ color: getServiceColor("FCSS") }}
                  >
                    FCSS
                  </span>
                </div>
                <p className="max-w-xl text-muted-foreground">
                  Provider details.
                </p>
              </header>

              <ButtonGroup>
                <SectionButton section={Section.STORAGE}>Storage</SectionButton>
                <ButtonGroupSeparator />
                <SectionButton section={Section.SLI_PERFORMANCE}>
                  SLI Performance
                </SectionButton>
                <ButtonGroupSeparator />
                <SectionButton section={Section.ECONOMICS}>
                  Economics
                </SectionButton>
              </ButtonGroup>

              <section
                id={Section.STORAGE}
                className="flex scroll-mt-header flex-col gap-4"
              >
                <header className="pb-2">
                  <h2 className="text-2xl">Storage</h2>
                  <p className="text-sm text-muted-foreground">
                    Capacity and deals for this provider.
                  </p>
                </header>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                  <TotalDealsCard providerId={providerId} />
                  <OnboardedDealsCard providerId={providerId} />
                  <TotalSpaceCard providerId={providerId} />
                  <PendingSpaceCard providerId={providerId} />
                  <CommittedSpaceCard providerId={providerId} />
                  <OnboardedDataSizeCard providerId={providerId} />
                </div>

                <OnboardedDataOverTimeCard providerId={providerId} />
                <DealsStorageListCard providerId={providerId} />
              </section>

              <section
                id={Section.SLI_PERFORMANCE}
                className="flex scroll-mt-header flex-col gap-4"
              >
                <header className="pb-2">
                  <h2 className="text-2xl">SLI Performance</h2>
                  <p className="text-sm text-muted-foreground">
                    How active deals perform against their service level
                    indicators.
                  </p>
                </header>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                  <TotalDealsCard providerId={providerId} />
                  <ActiveDealsCard providerId={providerId} />
                  <CompliantDealsPercentageCard providerId={providerId} />
                  <CompliantDealsCard providerId={providerId} />
                  <NonCompliantDealsCard providerId={providerId} />
                  <UnknownDealsCard providerId={providerId} />
                </div>

                <PerformanceHistoryCard providerId={providerId} />
                <ComplianceIndicatorBreakdownCard providerId={providerId} />
              </section>

              <section
                id={Section.ECONOMICS}
                className="flex scroll-mt-header flex-col gap-4"
              >
                <header className="pb-2">
                  <h2 className="text-2xl">Economics</h2>
                  <p className="text-sm text-muted-foreground">
                    Rails, revenue and settlements for this provider.
                  </p>
                </header>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                  <TotalRailsCard providerId={providerId} />
                  <ActiveRailsCard providerId={providerId} />
                  <LastSettlementCard providerId={providerId} />
                  <TotalStablecoinRevenueCard providerId={providerId} />
                  <PredictedStablecoinRevenueCard providerId={providerId} />
                  <TotalStablecoinSettledCard providerId={providerId} />
                </div>

                <PerTokenEconomicsStatistics
                  className="mb-2"
                  providerId={providerId}
                />
                <SettlementsOverTimeCards providerId={providerId} />
                <DealsEconomicsListCard providerId={providerId} />
              </section>

              <div className="flex items-center justify-between">
                <Link
                  href="/storage-providers"
                  className={cn(
                    buttonVariants({ variant: "link" }),
                    "text-muted-foreground"
                  )}
                >
                  <ArrowLeftIcon />
                  Back to overview
                </Link>

                <BackToTopButton />
              </div>
            </Container>
          </main>
        </div>
      </Suspense>
    </SWRConfig>
  );
}
