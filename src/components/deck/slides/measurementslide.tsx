import SlideFrame from "@/components/deck/slideframe";
import styles from "./measurementslide.module.css";

const metrics = [
  ["Search Console", "Impressions, clicks, indexed pages, crawl issues, and the queries that already surface the site."],
  ["AI mention checks", "Track whether the brand is mentioned, cited, or summarized correctly in answer engines."],
  ["Content performance", "Compare guides, FAQs, service pages, and comparison pages by assisted conversions."],
  ["Trust growth", "Monitor reviews, backlinks, branded searches, source mentions, and local authority signals."],
];

export default function MeasurementSlide() {
  return (
    <SlideFrame number="09" kicker="Measurement">
      <section className={styles.layout}>
        <div className={styles.copy}>
          <h1 className="fade-2">
            AI visibility needs more than normal ranking reports.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            Traditional SEO tracks rankings, impressions, clicks, and
            conversions. AI search adds new questions: is the brand mentioned,
            cited, summarized accurately, and connected to the right topics?
          </p>
        </div>

        <div className={`${styles.dashboard} fade-4`}>
          <div className={styles.dashboardHeader}>Visibility dashboard</div>
          {metrics.map(([title, text]) => (
            <div className={styles.metric} key={title}>
              <span>{title}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </SlideFrame>
  );
}
