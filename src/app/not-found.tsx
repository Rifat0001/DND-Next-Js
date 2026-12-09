import type { Metadata } from "next";

import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Subtitle from "@/components/ui/Subtitle";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <Container className="flex flex-col items-start gap-6">
        <Subtitle withLine>Error 404</Subtitle>
        <h1 className="text-4xl leading-tight font-extrabold md:text-6xl">
          Page not found
        </h1>
        <p className="max-w-md leading-normal text-body">
          The page you are looking for does not exist or has been moved. Head back to the
          home page or get in touch with our team.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" className="border-line text-ink hover:bg-surface">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
