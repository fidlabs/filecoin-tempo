import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";
import { Badge } from "./ui/badge";

type Status = "active" | "paused" | "blocked" | "degraded";

export type FcssProviderStatusBadgeProps = ComponentProps<typeof Badge> & {
  status: Status;
};

function getStatusBadgeColor(status: Status): string {
  switch (status) {
    case "active":
      return "bg-green-200 text-green-800";
    case "paused":
      return "bg-gray-200 text-gray-800";
    case "blocked":
      return "bg-red-200 text-red-800";
    case "degraded":
      return "bg-yellow-200 text-yellow-800";
  }
}

function getStatusBadgeText(status: Status): string {
  switch (status) {
    case "active":
      return "Active";
    case "paused":
      return "Paused";
    case "blocked":
      return "Blocked";
    case "degraded":
      return "Degraded";
  }
}

export function FcssProviderStatusBadge({
  className,
  status,
  ...rest
}: FcssProviderStatusBadgeProps) {
  const color = getStatusBadgeColor(status);
  const text = getStatusBadgeText(status);

  return (
    <Badge {...rest} className={cn(color, className)}>
      {text}
    </Badge>
  );
}
