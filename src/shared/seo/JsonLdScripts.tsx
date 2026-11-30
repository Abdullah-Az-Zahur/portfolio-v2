import { getStructuredData } from "./structuredData";

function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function JsonLdScripts() {
  return (
    <>
      {getStructuredData().map((structuredData) => (
        <script
          key={structuredData["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
      ))}
    </>
  );
}
