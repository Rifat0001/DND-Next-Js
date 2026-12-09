import { siteConfig } from "@/data/site";

const { url, contact } = siteConfig;

const organizationId = `${url}/#organization`;
const websiteId = `${url}/#website`;

export const organizationSchema = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.brand,
  legalName: siteConfig.name,
  slogan: siteConfig.tagline,
  url,
  logo: {
    "@type": "ImageObject",
    url: `${url}${siteConfig.logo}`,
  },
  description: siteConfig.description,
  email: contact.email,
  founder: { "@type": "Person", name: "Dharmendra Nayee" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "SRTIP, Block B-B53-154",
    addressLocality: "Sharjah",
    addressCountry: "AE",
  },
  contactPoint: contact.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone.number,
    email: contact.email,
    contactType: "sales",
    areaServed: phone.label === "UK" ? "GB" : "AE",
    availableLanguage: "English",
  })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  url,
  name: siteConfig.brand,
  inLanguage: siteConfig.locale,
  publisher: { "@id": organizationId },
};

export function contactPageSchema(path: string, name: string, description: string) {
  return {
    "@type": "ContactPage",
    "@id": `${url}${path}#webpage`,
    url: `${url}${path}`,
    name,
    description,
    inLanguage: siteConfig.locale,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}
