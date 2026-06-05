import SlideFrame from "@/components/deck/slideframe";
import styles from "./implementationplanslide.module.css";

const steps = [
  ["Question-first pages", "Use real customer questions as headings, then answer them directly in the first few sentences."],
  ["Evidence and specifics", "Add examples, pricing context, service areas, comparisons, original experience, and sources where needed."],
  ["Retrieval structure", "Use short sections, FAQs, tables, descriptive headings, alt text, internal links, and schema markup."],
  ["Crawler access", "Check robots.txt so Googlebot, Bingbot, and approved AI search crawlers can access important pages."],
  ["Human review", "AI-assisted content should still be edited for accuracy, usefulness, tone, and brand trust."],
];

export default function ImplementationPlanSlide() {
  return (
    <SlideFrame number="08" kicker="Implementation Plan">
      <section className={styles.layout}>
        <div className={styles.copy}>
          <h1 className="fade-2">
            The practical strategy is SEO plus AI-ready content.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            The goal is not to chase tricks. The goal is to make each important
            page specific, credible, crawlable, and easy for AI systems to use
            as a reliable source. The work should look like a repeatable content
            and technical process.
          </p>
        </div>

        <div className={`${styles.roadmap} fade-4`}>
          <div className={styles.roadmapHeader}>Optimization workflow</div>
          {steps.map(([title, text], index) => (
            <div className={styles.step} key={title}>
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <div>
                <span>{title}</span>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SlideFrame>
  );
}
