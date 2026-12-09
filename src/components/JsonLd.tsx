type JsonLdProps = {
  data: Record<string, unknown>[];
};

export default function JsonLd({ data }: JsonLdProps) {
  const graph = { "@context": "https://schema.org", "@graph": data };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
