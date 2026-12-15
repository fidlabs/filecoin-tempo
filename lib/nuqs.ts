import { parseAsStringEnum } from "nuqs/server";

export const availableHistoryPeriods = ["30d", "90d", "1y", "all"] as const;
export const historyPeriodParser = parseAsStringEnum([
  ...availableHistoryPeriods,
]).withDefault("30d");
