/**
 * Renders a structured-data block. Pair with `buildPageSchema()` from lib/seo
 * so pages don't hand-roll the <script type="application/ld+json"> incantation.
 *
 * `JSON.stringify` doesn't escape `<`, so CMS text containing `</script>` would
 * close the tag early (XSS). Escaping `<` as `\u003c` is still valid JSON and is
 * what the Next.js JSON-LD guide recommends. U+2028/2029 are escaped for older
 * JS parsers.
 */
export function JsonLd({ schema }: { schema: object }) {
  const json = JSON.stringify(schema)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
