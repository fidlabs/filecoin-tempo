"use client";

import { useFpvIndexerStatus } from "@/hooks/use-fpv-indexer-status";
import { filecoinCalibrationChainId } from "@/lib/constants";
import {
  ExplorerActionsMenu,
  type ExplorerActionsMenuProps,
} from "./explorer-actions-menu";

export type FpvIndexerExplorerActionsMenuProps = Omit<
  ExplorerActionsMenuProps,
  "isLoading" | "testnet"
>;

export function FpvIndexerExplorerActionsMenu(
  props: FpvIndexerExplorerActionsMenuProps
) {
  const { data: status, error, isLoading } = useFpvIndexerStatus();

  if (error) return null;

  return (
    <ExplorerActionsMenu
      {...props}
      isLoading={isLoading}
      testnet={status?.chainId === filecoinCalibrationChainId}
    />
  );
}
