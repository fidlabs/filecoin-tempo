import { Badge } from "@/components/ui/badge";
import type { ClientsList } from "@/lib/hyperion";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type WalletStatus = ClientsList["data"][number]["walletStatus"];
type TextVariant = "short" | "long";

type ClientWalletStatusBadgeProps = ComponentProps<typeof Badge> & {
  textVariant?: TextVariant;
  walletStatus: WalletStatus;
};

function getBadgeText(walletStatus: WalletStatus) {
  switch (walletStatus) {
    case "funded":
      return "Funded";
    case "low_balance":
      return "Low Balance";
    case "empty":
      return "Empty";
    case "not_set_up":
      return "Not Set Up";
  }
}

export function ClientWalletStatusBadge({
  className,
  textVariant = "short",
  walletStatus,
  ...rest
}: ClientWalletStatusBadgeProps) {
  return (
    <Badge
      {...rest}
      className={cn(
        walletStatus === "funded" && "bg-green-200 text-green-800",
        walletStatus === "low_balance" && "bg-yellow-200 text-yellow-800",
        walletStatus === "empty" && "bg-red-200 text-red-800",
        walletStatus === "not_set_up" && "bg-gray-200 text-gray-800",
        className
      )}
    >
      {getBadgeText(walletStatus) + (textVariant === "short" ? "" : " Wallet")}
    </Badge>
  );
}
