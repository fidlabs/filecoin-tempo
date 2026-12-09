import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("container mx-auto px-5 sm:px-8", className)}
      {...props}
    />
  );
}
