import SlideFrame from "@/components/deck/slideframe";
import styles from "./seofoundationslide.module.css";

const actions = [
  ["Index access", "Make important pages crawlable, indexable, and internally linked so search systems can discover them."],
  ["Content clarity", "Use plain titles, descriptive headings, summaries, and helpful meta descriptions."],
  ["Page quality", "Keep pages fast, mobile-friendly, original, and useful instead of thin AI-generated filler."],
  ["Trust signals", "Show company details, reviews, expertise, author context, and supporting sources where needed."],
];

export default function SeoFoundationSlide() {
  return (
    <SlideFrame number="02" kicker="SEO Foundation">
      <section className={styles.layout}>
        <div className={styles.copy}>
          <h1 className="fade-2">
            AI visibility still starts with strong SEO fundamentals.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            AI search does not replace normal SEO. It builds on it. If a page is
            blocked, unclear, slow, duplicate, or hard to trust, it is less
            likely to work well in either classic search results or AI-generated
            answers.
          </p>
        </div>

        <div className={`${styles.serpPanel} fade-4`}>
          <div className={styles.searchLine}>Search result foundation</div>
          <div className={styles.resultPreview}>
            <span>bluealpine.com / ai-search-guide</span>
            <h2>How to Optimize a Website for AI Search</h2>
            <p>
              A direct guide covering crawlability, structured content, schema,
              trust signals, and measurement for AI search visibility.
            </p>
          </div>

          <div className={styles.list}>
            {actions.map(([title, text], index) => (
              <div className={styles.row} key={title}>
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
