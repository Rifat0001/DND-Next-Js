import ContactHero from "@/components/contact/ContactHero";
import DirectLine from "@/components/contact/DirectLine";
import EnquiryForm from "@/components/contact/EnquiryForm";
import JsonLd from "@/components/JsonLd";
import Container from "@/components/ui/Container";
import { breadcrumbSchema, contactPageSchema } from "@/lib/structured-data";
import { createMetadata } from "@/lib/seo";

const title = "Contact Us";
const description =
  "Discuss your drainage and infrastructure requirements with DND Construction Technicals. Call, email or send an enquiry to our team in the UAE and UK.";

export const metadata = createMetadata({ title, description, path: "/contact" });

export const revalidate = 86400;

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          contactPageSchema("/contact", title, description),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: title, path: "/contact" },
          ]),
        ]}
      />

      <ContactHero />

      <section className="py-20 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-[0.92fr_1fr] lg:items-start lg:gap-x-20">
          <DirectLine />
          <EnquiryForm />
        </Container>
      </section>
    </>
  );
}
