/**
 * Renders schema.org structured data. `<` is escaped so content can't close the script tag.
 * Server-rendered only; `application/ld+json` is data, so React does not execute it.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml -- JSON-LD must be raw JSON; built from our own content and escaped below
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
