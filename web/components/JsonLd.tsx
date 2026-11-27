/** Structured data voor zoekmachines (schema.org). Het "<"-teken wordt ontsnapt zodat de inhoud het script nooit kan afsluiten. */
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
