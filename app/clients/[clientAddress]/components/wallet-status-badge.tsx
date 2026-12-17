"use client";

import { ClientWalletStatusBadge } from "@/components/client-wallet-status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useClientDetails } from "@/hooks/use-client-details";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

export type WalletStatusBadgeProps = ComponentProps<"span"> & {
  clientAddress: string;
};

export function WalletStatusBadge({
  className,
  clientAddress,
  ...rest
}: WalletStatusBadgeProps) {
  const { data } = useClientDetails({ clientAddress });

  return data ? (
    <ClientWalletStatusBadge
      {...rest}
      className={className}
      walletStatus={data.walletStatus}
      textVariant="long"
    />
  ) : (
    <Skeleton as="span" className={cn(className)} />
  );
}
