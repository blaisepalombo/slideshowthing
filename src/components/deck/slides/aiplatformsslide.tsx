import SlideFrame from "@/components/deck/slideframe";
import styles from "./aiplatformsslide.module.css";

const platforms = [
  ["Google AI Overviews", "AI answers can appear above traditional results and cite helpful web sources."],
  ["Google AI Mode", "Conversational search can handle follow-up questions and surface useful links."],
  ["ChatGPT Search", "Current or research-based answers can include source links from the web."],
  ["Bing Copilot", "Bing content may support search results, Copilot grounding, and citations."],
  ["Perplexity", "Citation-heavy answers reward clear sources and direct explanations."],
  ["AI crawlers", "Robots settings can affect whether AI search systems can discover public content."],
];

export default function AiPlatformsSlide() {
  return (
    <SlideFrame number="05" kicker="AI Discovery Map">
      <section className={styles.layout}>
        <div className={styles.intro}>
          <h1 className="fade-2">
            AI search visibility depends on discovery, retrieval, and trust.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            The platforms are different, but the pattern is similar. Content has
            to be accessible to crawlers, organized enough to retrieve, and
            credible enough to use as a source in an answer.
          </p>
        </div>

        <div className={`${styles.sourceMap} fade-4`}>
          <div className={styles.mapHeader}>
            <span>Source ecosystem</span>
            <p>Where optimized pages can be discovered and referenced.</p>
          </div>

          <div className={styles.grid}>
            {platforms.map(([name, description]) => (
              <div className={styles.card} key={name}>
                <span>{name}</span>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SlideFrame>
  );
}
