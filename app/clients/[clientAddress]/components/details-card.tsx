"use client";

import { LocalDate } from "@/components/local-date";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useClientDetails } from "@/hooks/use-client-details";
import type { ClientDetails } from "@/lib/hyperion";
import { cn, getServiceColor, shortenAddress } from "@/lib/utils";
import {
  Fragment,
  type ComponentProps,
  type PropsWithChildren,
  type ReactNode,
} from "react";

export type DetailsCardProps = ComponentProps<typeof Card> & {
  clientAddress: string;
};

function Label({ children }: PropsWithChildren) {
  return <h5 className="mb-1 text-muted-foreground">{children}</h5>;
}

function ValueText({ error, value }: { error: unknown; value: ReactNode }) {
  const inner = !!error ? (
    "Error"
  ) : value === null ? (
    <Skeleton as="span" className="block h-lh w-[100px]" />
  ) : (
    value
  );

  return (
    <p className={cn("text-base font-semibold", !!error && "text-destructive")}>
      {inner}
    </p>
  );
}

function Services({ services }: { services: ClientDetails["servicesUsed"] }) {
  const servicesDisplayed = (
    Object.keys(services) as Array<keyof ClientDetails["servicesUsed"]>
  )
    .filter((key) => {
      return services[key];
    })
    .map((input) => {
      const service = input === "fcss" ? "FCSS" : "FWSS";
      return (
        <span
          key={service}
          style={{
            color: getServiceColor(service),
          }}
        >
          {service}
        </span>
      );
    });

  return (
    <>
      {servicesDisplayed.map((element, index) => {
        return (
          <Fragment key={index}>
            {element}
            {index !== servicesDisplayed.length - 1}
          </Fragment>
        );
      })}
    </>
  );
}

export function DetailsCard({ clientAddress, ...rest }: DetailsCardProps) {
  const { data, error } = useClientDetails({ clientAddress });

  return (
    <Card {...rest}>
      <CardContent className="grid md:grid-cols-3">
        <div>
          <Label>Wallet</Label>
          <ValueText
            error={error}
            value={data ? shortenAddress(data.clientAddress) : null}
          />
        </div>

        <div>
          <Label>Services Used</Label>
          <ValueText
            error={error}
            value={data ? <Services services={data.servicesUsed} /> : null}
          />
        </div>

        <div>
          <Label>First Onboarded</Label>
          <ValueText
            error={error}
            value={
              data ? (
                data.firstOnboardedAt ? (
                  <LocalDate
                    date={data.firstOnboardedAt}
                    options={{
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }}
                  />
                ) : (
                  "No data onboarded"
                )
              ) : null
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
