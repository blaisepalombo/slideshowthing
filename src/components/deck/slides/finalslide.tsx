import SlideFrame from "@/components/deck/slideframe";
import styles from "./finalslide.module.css";

const summary = [
  ["SEO", "Makes the page discoverable through crawlability, structure, and useful content."],
  ["AEO", "Makes the answer clear through concise explanations and question-first sections."],
  ["GEO", "Makes the source usable by AI through evidence, entities, and citation-worthy details."],
  ["Trust", "Makes the content worth referencing through reviews, expertise, accuracy, and authority."],
];

export default function FinalSlide() {
  return (
    <SlideFrame number="09" kicker="Final Takeaway">
      <section className={styles.layout}>
        <div className={styles.copy}>
          <h1 className="fade-2">
            The future is not SEO versus AI. It is SEO plus AI visibility.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            A strong page should rank in search, answer a user’s question, and
            give AI systems enough structure and credibility to use it as a
            source. The best strategy is not to trick AI. It is to make the page
            genuinely clearer, more useful, and easier to verify.
          </p>
        </div>

        <div className={`${styles.summaryPanel} fade-4`}>
          <div className={styles.formula}>Search visibility = discovery + clarity + evidence + trust</div>
          <div className={styles.summary}>
            {summary.map(([title, text]) => (
              <div key={title}>
                <span>{title}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SlideFrame>
  );
}
