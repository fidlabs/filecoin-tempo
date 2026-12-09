"use client";

import { cn } from "@/lib/utils";
import { ArrowUpToLineIcon } from "lucide-react";
import { ComponentProps, useCallback } from "react";
import { Button } from "./ui/button";

type ButtonProps = ComponentProps<typeof Button>;
type ClickHandler = NonNullable<ButtonProps["onClick"]>;
export type BackToTopButtonProps = ButtonProps;

export function BackToTopButton({
  className,
  onClick,
  ...rest
}: BackToTopButtonProps) {
  const handleClick = useCallback<ClickHandler>(
    (...args) => {
      onClick?.(...args);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [onClick]
  );

  return (
    <Button
      variant="link"
      {...rest}
      className={cn("text-muted-foreground", className)}
      onClick={handleClick}
    >
      Back to top
      <ArrowUpToLineIcon />
    </Button>
  );
}
