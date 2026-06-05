import SlideFrame from "@/components/deck/slideframe";
import styles from "./producttosourceslide.module.css";

const sourceSteps = [
  ["Crawlable product page", "Make the page accessible through internal links, sitemap coverage, clean URLs, and allowed crawler access."],
  ["Detailed product proof", "Add specs, use cases, warranty details, photos, reviews, and customer examples so the page is more than a sales pitch."],
  ["Question-based support", "Build FAQs, comparison pages, maintenance guides, and buying guides around the questions people actually ask AI tools."],
  ["Structured context", "Use schema markup and clear headings so search engines can identify the product, brand, features, reviews, and related content."],
];

const ecosystem = [
  "Product specs",
  "FAQs",
  "Comparison guide",
  "Customer examples",
  "Warranty details",
  "Maintenance guide",
];

export default function ProductToSourceSlide() {
  return (
    <SlideFrame number="07" kicker="Product Example">
      <section className={styles.layout}>
        <div className={styles.copy}>
          <h1 className="fade-2">
            A product page has to become an AI-ready source.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            If someone asks an AI tool, “What is the best freeze dryer for home
            food storage?”, one thin product page is usually not enough. The
            stronger strategy is to build a content ecosystem around the product
            so AI systems can understand what it is, who it is for, and why it
            fits a specific need.
          </p>

          <p className={`${styles.caution} fade-3`}>
            The goal is not to force an AI system to recommend the product. The
            goal is to improve the chance that the product is discoverable,
            understandable, specific, and trustworthy enough to be considered.
          </p>
        </div>

        <div className={`${styles.panel} fade-4`}>
          <div className={styles.queryBox}>
            <span>User asks</span>
            <p>“What is the best freeze dryer for home food storage?”</p>
          </div>

          <div className={styles.ecosystem}>
            {ecosystem.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className={styles.steps}>
            {sourceSteps.map(([title, text], index) => (
              <div className={styles.step} key={title}>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <div>
                  <span>{title}</span>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SlideFrame>
  );
}
