import SlideFrame from "@/components/deck/slideframe";
import styles from "./overviewslide.module.css";

const signals = [
  ["Crawlable", "Search and AI systems need access to the important public pages first."],
  ["Structured", "Clear headings, schema, internal links, and answer blocks reduce confusion."],
  ["Citable", "Specific evidence, examples, and source quality give AI a reason to reference the page."],
];

export default function OverviewSlide() {
  return (
    <SlideFrame number="01" kicker="AI Search Strategy">
      <section className={styles.layout}>
        <div className={styles.main}>
          <h1 className="fade-2">Search is shifting from links to answers.</h1>

          <p className={`${styles.lead} fade-3`}>
            This project shows how a website can be optimized for traditional
            search and AI answer engines. The main idea is simple: make content
            easy to discover, easy to understand, and strong enough to be cited
            when AI systems build an answer.
          </p>
        </div>

        <div className={`${styles.answerPanel} fade-4`}>
          <div className={styles.queryBar}>How should a website prepare for AI search?</div>
          <div className={styles.answerBlock}>
            <span>AI-ready answer</span>
            <p>
              Build pages around clear user questions, direct answers, source
              credibility, structured data, and crawl access. Traditional SEO
              still matters, but AI search also rewards content that can be
              retrieved, summarized, and referenced accurately.
            </p>
          </div>

          <div className={styles.signalGrid}>
            {signals.map(([label, text]) => (
              <div className={styles.signal} key={label}>
                <strong>{label}</strong>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SlideFrame>
  );
}
