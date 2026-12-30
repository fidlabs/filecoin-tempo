import z from "zod";
import { createJsonFetcher } from "./data-fetching";
import { createUrlBuilder } from "./url-builder";
import { bigUint, boolToString, uint53, unitInterval } from "./validation";

// Constants
export const HYPERION_API_URL = process.env.NEXT_PUBLIC_HYPERION_API_URL;

// Common
function context(subsection: string): string {
  return `[HYPERION][${subsection}]`;
}

const order = z.enum(["asc", "desc"]);

const period = z.enum(["30d", "90d", "1y", "all"]);

const service = z.enum(["fcss", "fwss", "all"]);
export type Service = z.infer<typeof service>;

const windowSize = z.enum(["day", "week", "month"]);
export type WindowSize = z.infer<typeof windowSize>;

const responseServiceKey = z.enum([
  ...service.exclude(["all"]).options,
  "total",
]);
export type ResponseServiceKey = z.infer<typeof responseServiceKey>;

const tokenValue = z.object({
  address: z.string(),
  symbol: z.string(),
  decimals: uint53,
  value: bigUint,
});
export type TokenValue = z.infer<typeof tokenValue>;

const clientWalletStatus = z.enum([
  "funded",
  "low_balance",
  "empty",
  "not_set_up",
]);

// Schemas
const paginationParameters = z.object({
  page: z.number().int().min(1).optional().transform(String),
  limit: z.number().int().min(1).optional().transform(String),
});
export type PaginationParameters = z.input<typeof paginationParameters>;

const paginationMetadata = z.object({
  page: z.number().int().min(1),
  pagesCount: z.number().int().min(1),
  totalCount: z.number().int().min(0),
});

const storageProvidersStatisticsParameters = z.object({
  period: period.optional(),
  service: service.optional(),
});

export type StorageProvidersStatisticsParameters = z.input<
  typeof storageProvidersStatisticsParameters
>;

const storageProvidersStatisticsPeriod = z.intersection(
  z.object({
    periodStart: z.iso.datetime().nullable(),
    periodEnd: z.iso.datetime(),
    earningsByToken: z.object({
      total: z.array(tokenValue),
      fcss: z.array(tokenValue),
      fwss: z.array(tokenValue).nullable(),
    }),
  }),
  z.record(
    z.enum([
      "totalProvidersCount",
      "activeProvidersCount",
      "stablecoinEarningsUSD",
      "averageSla",
    ]),
    z.record(responseServiceKey, z.number().nullable())
  )
);

const storageProvidersStatistics = z.object({
  period,
  service,
  current: storageProvidersStatisticsPeriod,
  previous: storageProvidersStatisticsPeriod.nullable(),
});
export type StorageProviderStatistics = z.infer<
  typeof storageProvidersStatistics
>;

const storageProvidersHistoryParameters = z.object({
  period: period.optional(),
  service: service.optional(),
  windowSize: windowSize.optional(),
});
export type StorageProvidersHistoryParameters = z.input<
  typeof storageProvidersHistoryParameters
>;

const storageProvidersHistory = z.array(
  z.intersection(
    z.object({
      date: z.iso.date(),
    }),
    z.record(
      z.enum([
        "newProvidersCount",
        "totalProvidersCount",
        "activeProvidersCount",
      ]),
      z.record(responseServiceKey, z.number().nullable())
    )
  )
);
export type StorageProvidersHistory = z.infer<typeof storageProvidersHistory>;

const fcssPaymentsHistoryParameters = z.object({
  windowSize: windowSize.optional(),
  netAmounts: boolToString.optional(),
  providerId: z.string().optional(),
});
export type FcssPaymentsHistoryParameters = z.input<
  typeof fcssPaymentsHistoryParameters
>;

export const fcssPaymentsHistory = z.array(
  z.object({
    date: z.iso.date(),
    stablecoinVolumeUSD: z.number(),
    stablecoinCumulativeTotalUSD: z.number(),
    volumeByToken: z.array(tokenValue),
    cumulativeTotalByToken: z.array(tokenValue),
  })
);
export type FcssPaymentsHistory = z.infer<typeof fcssPaymentsHistory>;

const clientsStatisticsParameters = z.object({
  period: period.optional(),
  service: service.optional(),
});

export type ClientsStatisticsParameters = z.input<
  typeof clientsStatisticsParameters
>;

const clientsStatisticsPeriod = z.intersection(
  z.object({
    periodStart: z.iso.datetime().nullable(),
    periodEnd: z.iso.datetime(),
  }),
  z.record(
    z.enum([
      "totalClientsCount",
      "averageDatasetsPerClient",
      "returningClientsCount",
      "fundedWalletsCount",
      "fundedWalletsPercentage",
    ]),
    z.record(responseServiceKey, z.number().nullable())
  )
);

const clientsStatistics = z.object({
  period,
  service,
  current: clientsStatisticsPeriod,
  previous: clientsStatisticsPeriod.nullable(),
});
export type ClientsStatistics = z.infer<typeof clientsStatistics>;

const clientsHistoryParameters = z.object({
  period: period.optional(),
  service: service.optional(),
  windowSize: windowSize.optional(),
});
export type ClientsHistoryParameters = z.input<typeof clientsHistoryParameters>;

const clientsHistory = z.array(
  z.intersection(
    z.object({
      date: z.iso.date(),
    }),
    z.record(
      z.enum([
        "newClientsCount",
        "totalClientsCount",
        "averageDatasetsPerClient",
      ]),
      z.record(responseServiceKey, z.number().nullable())
    )
  )
);
export type ClientsHistory = z.infer<typeof clientsHistory>;

const clientsReturningHistoryParameters = z.object({
  period: period.optional(),
  service: service.optional(),
});
export type ClientsReturningHistoryParameters = z.input<
  typeof clientsReturningHistoryParameters
>;

const clientsReturningHistory = z.array(
  z.intersection(
    z.object({
      date: z.iso.date(),
    }),
    z.record(
      z.enum([
        "returningClientsCount",
        "onboardedNewDatasetsClientsCount",
        "extendedDealsClientsCount",
      ]),
      z.record(responseServiceKey, z.number().nullable())
    )
  )
);
export type ClientsReturningHistory = z.infer<typeof clientsReturningHistory>;

const revenueConcentrationHistoryParameters = z.object({
  period: period.optional(),
  service: service.optional(),
  windowSize: windowSize.optional(),
});
export type RevenueConcentrationHistoryParameters = z.input<
  typeof revenueConcentrationHistoryParameters
>;

const revenueConcentrationHistory = z.array(
  z.intersection(
    z.object({
      date: z.iso.date(),
    }),
    z.record(
      z.enum(["topClientsRevenueShare"]),
      z.record(responseServiceKey, z.number().nullable())
    )
  )
);
export type RevenueConcentrationHistory = z.infer<
  typeof revenueConcentrationHistory
>;

const clientsListParameters = paginationParameters.extend({
  service: service.optional(),
});
export type ClientsListParameters = z.input<typeof clientsListParameters>;

const clientsList = z.object({
  pagination: paginationMetadata,
  data: z.array(
    z.object({
      clientAddress: z.string(),
      datasetsCount: z.record(responseServiceKey, z.number().nullable()),
      walletStatus: clientWalletStatus,
    })
  ),
});
export type ClientsList = z.infer<typeof clientsList>;

const fcssProvidersListParameters = paginationParameters.extend({
  providerId: z.string().optional(),
  active: boolToString.optional(),
});
export type FcssProvidersListParameters = z.input<
  typeof fcssProvidersListParameters
>;

const fcssProvidersList = z.object({
  pagination: paginationMetadata,
  data: z.array(
    z.object({
      providerId: z.string(),
      status: z.enum(["active", "paused", "blocked", "degraded"]),
      paused: z.boolean(),
      blocked: z.boolean(),
      availableBytes: bigUint,
      committedBytes: bigUint,
      pendingBytes: bigUint,
      activeDealsCount: uint53,
      registeredAtBlock: bigUint,
      lastDealAt: z.iso.datetime().nullable(),
      onboardedDatasetsCount: uint53,
      averageSla: z.number().min(0).max(1).nullable(),
    })
  ),
});
export type FcssProvidersList = z.infer<typeof fcssProvidersList>;

const fcssProviderStorageStatisticsParameters = z
  .object({
    providerId: z.string(),
  })
  .transform(({ providerId }) => {
    return new URL(
      `/po-rep/providers/${providerId}/storage-stats`,
      HYPERION_API_URL
    );
  });
export type FcssProviderStorageStatisticsParameters = z.input<
  typeof fcssProviderStorageStatisticsParameters
>;

const fcssProviderStorageStatistics = z.object({
  totalDealsCount: uint53,
  onboardedDealsCount: uint53,
  totalAvailableBytes: bigUint,
  pendingBytes: bigUint,
  committedBytes: bigUint,
  onboardedBytes: bigUint,
});
export type FcssProviderStorageStatistics = z.infer<
  typeof fcssProviderStorageStatistics
>;

const fcssOnboardedDataHistoryParameters = z.object({
  windowSize: windowSize.optional(),
  providerId: z.string().optional(),
});
export type FcssOnboardedDataHistoryParameters = z.input<
  typeof fcssOnboardedDataHistoryParameters
>;

const fcssOnboardedDataHistory = z.array(
  z.object({
    date: z.iso.date(),
    volume: bigUint,
    cumulativeTotal: bigUint,
  })
);
export type FcssOnboardedDataHistory = z.infer<typeof fcssOnboardedDataHistory>;

const fcssDealsListParameters = paginationParameters.extend({
  providerId: z.string().optional(),
  clientAddress: z.string().optional(),
  railState: z.enum(["idle", "active", "terminated", "finalized"]).optional(),
  pieceCid: z.string().optional(),
  activeOnly: boolToString.optional(),
  sort: z
    .enum([
      "deal_idd",
      "deal_size_bytes",
      "predicted_deal_revenue",
      "total_amount_settled",
      "total_settlements_count",
      "last_settlement_epoch",
      "deal_created_at_epoch",
    ])
    .optional(),
  order: order.optional(),
});
export type FcssDealsListParameters = z.input<typeof fcssDealsListParameters>;

const fcssDealsList = z.object({
  pagination: paginationMetadata,
  data: z.array(
    z.object({
      dealId: z.coerce.bigint().min(1n),
      providerId: z.string(),
      clientAddress: z.string(),
      dealState: z.enum([
        "PROPOSED",
        "ACCEPTED",
        "ACTIVE",
        "FINALIZED",
        "REJECTED",
        "EXPIRED",
        "EARLY_TERMINATED",
      ]),
      dealType: z.enum(["NONE", "PUBLIC", "PRIVATE"]),
      railId: z.coerce.bigint().min(1n).nullable(),
      railState: z
        .enum(["idle", "active", "terminated", "finalized"])
        .nullable(),
      active: z.boolean(),
      tokenAddress: z.string().nullable(),
      tokenSymbol: z.string().nullable(),
      tokenDecimals: uint53.nullable(),
      minRequiredRetrievability: unitInterval.nullable(),
      minRequiredBandwidthMbps: z.number().min(1).nullable(),
      maxRequiredLatencyMs: z.number().min(1).nullable(),
      minRequiredIndexing: unitInterval.nullable(),
      dealSizeBytes: bigUint,
      isDataOnboarded: z.boolean(),
      pricePerSectorPerMonthWei: bigUint,
      predictedDealRevenueWei: bigUint,
      totalSettledValueWei: bigUint.nullable(),
      settlementsCount: uint53.nullable(),
      lastSettlementAt: z.iso.datetime().nullable(),
      dealCreatedAt: z.iso.datetime(),
      dealCreatedAtEpoch: bigUint,
    })
  ),
});
export type FcssDealsList = z.infer<typeof fcssDealsList>;

const fcssProviderComplianceStatisticsParameters = z
  .object({
    providerId: z.string(),
  })
  .transform(({ providerId }) => {
    return new URL(
      `/po-rep/providers/${providerId}/compliance-stats`,
      HYPERION_API_URL
    );
  });
export type FcssProviderComplianceStatisticsParameters = z.input<
  typeof fcssProviderComplianceStatisticsParameters
>;

const fcssProviderComplianceStatistics = z.object({
  totalDealsCount: uint53,
  activeDealsCount: uint53,
  compliantDealsPercentage: unitInterval.nullable(),
  compliantDealsCount: uint53,
  nonCompliantDealsCount: uint53,
  unknownDealsCount: uint53,
  nonCompliantDealsCountByIndicator: z.object({
    retrievability: uint53,
    latency: uint53,
    bandwidth: uint53,
    indexing: uint53.nullable(),
  }),
  averageSla: z.number().nullable(),
  measurementsCount: uint53,
  expectedMeasurementsCount: uint53,
});
export type FcssProviderComplianceStatistics = z.infer<
  typeof fcssProviderComplianceStatistics
>;

const fcssSliComplianceHistoryParameters = z.object({
  windowSize: windowSize.optional(),
  providerId: z.string().optional(),
  dealId: z.bigint().transform(String).optional(),
});
export type FcssSliComlianceHistoryParameters = z.input<
  typeof fcssSliComplianceHistoryParameters
>;

const fcssSliComplianceHistoryEntry = z.intersection(
  z.object({
    date: z.iso.date(),
    averageSla: z.number().nullable(),
    measurementsCount: uint53,
    expectedMeasurementsCount: uint53,
  }),
  z.record(
    z.enum(["compliant", "nonCompliant", "unknown"]),
    z.object({
      providersCount: uint53,
      providersPercentage: unitInterval,
      dealsCount: uint53,
      dealsPercentage: unitInterval,
      totalDealsSize: bigUint,
      totalDealsSizePercentage: unitInterval,
    })
  )
);

const fcssSliComplianceHistory = z.array(fcssSliComplianceHistoryEntry);
export type FcssSliComplianceHistory = z.infer<typeof fcssSliComplianceHistory>;

const fcssProviderEconomicsStatisticsParameters = z.object({
  providerId: z.string(),
});
export type FcssProviderEconomicsStatisticsParameters = z.input<
  typeof fcssProviderEconomicsStatisticsParameters
>;

const fcssProviderEconomicsStatistics = z.object({
  totalRailsCount: uint53,
  activeRailsCount: uint53,
  stablecoinTotalRevenueUSD: z.number(),
  stablecoinPredictedRevenueUSD: z.number(),
  stablecoinTotalSettledUSD: z.number(),
  totalRevenueByToken: z.array(tokenValue),
  predictedRevenueByToken: z.array(tokenValue),
  totalSettledByToken: z.array(tokenValue),
  lastSettlementAt: z.iso.datetime().nullable(),
});
export type FcssProviderEconomicsStatistics = z.infer<
  typeof fcssProviderEconomicsStatistics
>;

const clientDetailsParameters = z.object({
  clientAddress: z.string(),
});
export type ClientDetailsParameters = z.input<typeof clientDetailsParameters>;

const clientDetails = z.object({
  clientAddress: z.string(),
  servicesUsed: z.object({
    fcss: z.boolean(),
    fwss: z.boolean().nullable(),
  }),
  datasetsCount: z.record(responseServiceKey, uint53.nullable()),
  firstOnboardedAt: z.iso.datetime().nullable(),
  averageSla: unitInterval.nullable(),
  stablecoinSpendLast30DaysUSD: z.number().nonnegative(),
  spendLast30DaysByToken: z.array(tokenValue),
  walletStatus: clientWalletStatus,
});
export type ClientDetails = z.infer<typeof clientDetails>;

const fcssClientSlaHistoryParameters = z.object({
  clientAddress: z.string(),
  period: period.optional(),
  windowSize: windowSize.optional(),
});
export type FcssClientSlaHistoryParameters = z.input<
  typeof fcssClientSlaHistoryParameters
>;

const fcssClientSlaHistory = z.object({
  slaTarget: unitInterval,
  data: z.array(
    z.object({
      date: z.iso.date(),
      averageSla: unitInterval.nullable(),
      dealsBelowTargetCount: uint53,
      dealsBelowTargetPercentage: unitInterval.nullable(),
    })
  ),
});
export type FcssClientSlaHistory = z.infer<typeof fcssClientSlaHistory>;

// Fetch methods
export const fetchStorageProvidersStatistics = createJsonFetcher({
  url: createUrlBuilder({
    url: "/storage-providers/statistics",
    base: HYPERION_API_URL,
    searchParamsSchema: storageProvidersStatisticsParameters,
  }),
  schema: storageProvidersStatistics,
  context: context("SPs stats"),
});

export const fetchStorageProvidersHistory = createJsonFetcher({
  url: createUrlBuilder({
    url: "/storage-providers/history",
    base: HYPERION_API_URL,
    searchParamsSchema: storageProvidersHistoryParameters,
  }),
  schema: storageProvidersHistory,
  context: context("SPs history"),
});

export const fetchFcssPaymentsHistory = createJsonFetcher({
  url: createUrlBuilder({
    url: "/po-rep/payments-history",
    base: HYPERION_API_URL,
    searchParamsSchema: fcssPaymentsHistoryParameters,
  }),
  schema: fcssPaymentsHistory,
  context: context("FCSS Payments History"),
});

export const fetchClientsStatistics = createJsonFetcher({
  url: createUrlBuilder({
    url: "/clients/statistics",
    base: HYPERION_API_URL,
    searchParamsSchema: clientsStatisticsParameters,
  }),
  schema: clientsStatistics,
  context: context("Clients stats"),
});

export const fetchClientsHistory = createJsonFetcher({
  url: createUrlBuilder({
    url: "/clients/history",
    base: HYPERION_API_URL,
    searchParamsSchema: clientsHistoryParameters,
  }),
  schema: clientsHistory,
  context: context("Clients history"),
});

export const fetchClientsReturningHistory = createJsonFetcher({
  url: createUrlBuilder({
    url: "/clients/returning-history",
    base: HYPERION_API_URL,
    searchParamsSchema: clientsReturningHistoryParameters,
  }),
  schema: clientsReturningHistory,
  context: context("Clients returning history"),
});

export const fetchClientsRevenueConcentrationHistory = createJsonFetcher({
  url: createUrlBuilder({
    url: "/clients/revenue-concentration-history",
    base: HYPERION_API_URL,
    searchParamsSchema: revenueConcentrationHistoryParameters,
  }),
  schema: revenueConcentrationHistory,
  context: context("Revenue concentration history"),
});

export const fetchClientsList = createJsonFetcher({
  url: createUrlBuilder({
    url: "/clients",
    base: HYPERION_API_URL,
    searchParamsSchema: clientsListParameters,
  }),
  schema: clientsList,
  context: context("Clients list"),
});

export const fetchFcssProvidersList = createJsonFetcher({
  url: createUrlBuilder({
    url: "/po-rep/providers",
    base: HYPERION_API_URL,
    searchParamsSchema: fcssProvidersListParameters,
  }),
  schema: fcssProvidersList,
  context: context("FCSS Providers list"),
});

export const fetchFcssProviderStorageStatistics = createJsonFetcher({
  url: fcssProviderStorageStatisticsParameters.decode,
  schema: fcssProviderStorageStatistics,
  context: context("FCSS Provider storage stats"),
});

export const fetchFcssOnboardedDataHistory = createJsonFetcher({
  url: createUrlBuilder({
    url: "/po-rep/onboarded-data-history",
    base: HYPERION_API_URL,
    searchParamsSchema: fcssOnboardedDataHistoryParameters,
  }),
  schema: fcssOnboardedDataHistory,
  context: context("FCSS Onboarded Data History"),
});

export const fetchFcssDealsList = createJsonFetcher({
  url: createUrlBuilder({
    url: "/po-rep/deals",
    base: HYPERION_API_URL,
    searchParamsSchema: fcssDealsListParameters,
  }),
  schema: fcssDealsList,
  context: context("FCSS Deals list"),
});

export const fetchFcssProviderComplianceStatistics = createJsonFetcher({
  url: fcssProviderComplianceStatisticsParameters.decode,
  schema: fcssProviderComplianceStatistics,
  context: context("FCSS Provider Compliance Stats"),
});

export const fetchFcssSliComplianceHistory = createJsonFetcher({
  url: createUrlBuilder({
    url: "/po-rep/sli-compliance-history",
    base: HYPERION_API_URL,
    searchParamsSchema: fcssSliComplianceHistoryParameters,
  }),
  schema: fcssSliComplianceHistory,
  context: context("FCSS Compliance History"),
});

export const fetchFcssProviderEconomicsStatistics = createJsonFetcher({
  url: fcssProviderEconomicsStatisticsParameters.transform(({ providerId }) => {
    return new URL(
      `/po-rep/providers/${providerId}/economics-stats`,
      HYPERION_API_URL
    );
  }).decode,
  schema: fcssProviderEconomicsStatistics,
  context: context("Fcss Provider Economics Stats"),
});

export const fetchClientDetails = createJsonFetcher({
  url: clientDetailsParameters.transform(({ clientAddress }) => {
    return new URL(`/clients/${clientAddress}`, HYPERION_API_URL);
  }).decode,
  schema: clientDetails,
  context: context("Client Details"),
});

export const fetchFcssClientSlaHistory = createJsonFetcher({
  url: fcssClientSlaHistoryParameters.transform(
    ({ clientAddress, ...urlParams }) => {
      const searchParams = new URLSearchParams(urlParams);
      const url = new URL(
        `/po-rep/clients/${clientAddress}/sla-history`,
        HYPERION_API_URL
      );
      url.search = searchParams.toString();
      return url;
    }
  ).decode,
  schema: fcssClientSlaHistory,
  context: context("FCSS Client SLA History"),
});
