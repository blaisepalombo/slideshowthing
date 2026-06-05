import SlideFrame from "@/components/deck/slideframe";
import styles from "./schemaslide.module.css";

const schemaTypes = ["Organization", "Article", "FAQPage", "Product", "Review"];

export default function SchemaSlide() {
  return (
    <SlideFrame number="06" kicker="Structured Data">
      <section className={styles.layout}>
        <div>
          <h1 className="fade-2">
            Structured data reduces ambiguity for search engines and AI systems.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            Schema markup does not guarantee rankings or AI citations. Its value
            is that it labels important details so machines can better
            understand entities, products, reviews, articles, FAQs, and business
            information.
          </p>
        </div>

        <div className={`${styles.stack} fade-4`}>
          <div className={styles.codeWindow}>
            <div className={styles.codeHeader}>schema.json</div>
            <pre>{`{
  "@type": "Organization",
  "name": "Blue Alpine",
  "sameAs": ["Google Business", "LinkedIn"],
  "areaServed": "Local service market"
}`}</pre>
          </div>

          <div className={styles.schemaList}>
            <span>Useful schema types</span>
            <p>{schemaTypes.join(" · ")}</p>
          </div>

          <p className={styles.note}>
            The safest approach is to use schema only when it matches visible
            page content. Structured data should clarify the page, not fake
            relevance or add information users cannot see.
          </p>
        </div>
      </section>
    </SlideFrame>
  );
}
