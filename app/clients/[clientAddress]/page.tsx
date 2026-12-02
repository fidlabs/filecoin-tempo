import { Container } from "@/components/container";
import { ExplorerActionsMenu } from "@/components/explorer-actions-menu";
import { Header } from "@/components/header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { shortenAddress } from "@/lib/utils";
import { GhostIcon } from "lucide-react";
import Link from "next/link";

type Props = {
  params: Promise<{
    clientAddress: string;
  }>;
};

export const instant = false;

export default async function ClientPage({ params }: Props) {
  const { clientAddress } = await params;

  return (
    <div className="min-h-svh">
      <Header />

      <main>
        <Container className="flex flex-col gap-8 pt-8 pb-16">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/clients" />}>
                  Clients
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{shortenAddress(clientAddress)}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div>
            <h1 className="flex max-w-2xl items-center gap-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              {shortenAddress(clientAddress)}
              <ExplorerActionsMenu
                input={clientAddress}
                variant="address"
                triggerButtonSize="icon-lg"
              />
            </h1>
            <p className="max-w-xl text-muted-foreground">Client overview.</p>
          </div>

          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <GhostIcon />
              </EmptyMedia>
              <EmptyTitle>Nothing but ghosts here</EmptyTitle>
              <EmptyDescription>
                Check back later when we update this page with exciting content!
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Container>
      </main>
    </div>
  );
}
