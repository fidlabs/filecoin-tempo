"use client";

import { cn } from "cn";
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

export type TruncatedTextProps = ComponentPropsWithoutRef<"span"> & {
  text: string;
};

export function TruncatedText({
  className,
  text,
  ...rest
}: TruncatedTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [truncated, setTruncated] = useState(false);

  useEffect(() => {
    function checkTruncation() {
      if (textRef.current) {
        const { scrollWidth, clientWidth } = textRef.current;
        setTruncated(scrollWidth > clientWidth);
      }
    }

    checkTruncation();

    window.addEventListener("resize", checkTruncation);

    return () => {
      window.removeEventListener("resize", checkTruncation);
    };
  }, [text]);

  const textElement = (
    <span {...rest} ref={textRef} className={cn("truncated block", className)}>
      {text}
    </span>
  );

  if (!truncated) {
    return textElement;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={textElement} />
        <TooltipContent>
          <p className="max-w-xs break-words">{text}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
