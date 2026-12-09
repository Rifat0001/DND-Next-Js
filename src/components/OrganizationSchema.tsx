import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";

export default function OrganizationSchema() {
  return <JsonLd data={[organizationSchema, websiteSchema]} />;
}
