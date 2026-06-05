import SlideFrame from "@/components/deck/slideframe";
import styles from "./aeogeoslide.module.css";

const compare = [
  ["SEO", "Can this page be found, crawled, understood, and ranked in normal search?"],
  ["AEO", "Does this page answer the exact question clearly enough to be used in an answer box?"],
  ["GEO", "Can a generative system summarize, cite, or recommend this page as a trusted source?"],
];

export default function AeoGeoSlide() {
  return (
    <SlideFrame number="04" kicker="AEO + GEO">
      <section className={styles.layout}>
        <div className={styles.copy}>
          <h1 className="fade-2">
            AEO and GEO turn SEO into answer-ready content.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            The page should not only contain keywords. It should contain clear
            explanations, concise answers, strong examples, and reliable signals
            that help search engines and AI systems understand why the source is
            useful.
          </p>
        </div>

        <div className={`${styles.answerCard} fade-4`}>
          <div className={styles.prompt}>Example AI answer layout</div>
          <p className={styles.answer}>
            “For AI search visibility, start with crawlable pages, then add
            direct answer sections, schema markup, internal links, source-backed
            claims, and proof that the business is trustworthy.”
          </p>

          <div className={styles.compare}>
            {compare.map(([label, text]) => (
              <div key={label}>
                <span>{label}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SlideFrame>
  );
}
