"use client";

import { type ComponentProps, useEffect, useState } from "react";

export type LocalDateProps = Omit<ComponentProps<"time">, "dateTime"> & {
  date: Date | string;
  options?: Intl.DateTimeFormatOptions;
};

function format(date: Date | string, options?: Intl.DateTimeFormatOptions) {
  const dateParsed = new Date(date);
  return dateParsed.toLocaleDateString(undefined, options);
}

export function LocalDate({ date, options, ...rest }: LocalDateProps) {
  const [text, setText] = useState(
    format(date, { ...options, timeZone: "UTC" })
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setText(format(date, options));
  }, [date, options]);

  return (
    <time
      {...rest}
      dateTime={typeof date === "string" ? date : date.toISOString()}
    >
      {text}
    </time>
  );
}
