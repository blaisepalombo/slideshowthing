import SlideFrame from "@/components/deck/slideframe";
import styles from "./aisearchshiftslide.module.css";

const stages = [
  ["User question", "A person asks a full question instead of typing only a short keyword."],
  ["Source retrieval", "The AI system looks for pages that match the topic, intent, and trusted entities."],
  ["Answer generation", "The system summarizes the best evidence and may include links or citations."],
  ["Brand visibility", "The win is not only a click. It is being mentioned, cited, or recommended."],
];

export default function AiSearchShiftSlide() {
  return (
    <SlideFrame number="03" kicker="AI Search Shift">
      <section className={styles.layout}>
        <div className={styles.header}>
          <h1 className="fade-2">
            AI changes the goal from ranking to being referenced.
          </h1>

          <p className={`${styles.lead} fade-3`}>
            Traditional SEO focuses on earning visibility in search results. AI
            search adds another layer: the page has to be useful enough for a
            system to retrieve it, summarize it, and connect it to the user’s
            question with confidence.
          </p>
        </div>

        <div className={`${styles.flowPanel} fade-4`}>
          <div className={styles.query}>“What company should I trust for this service?”</div>
          <div className={styles.flow}>
            {stages.map(([title, text], index) => (
              <div className={styles.stage} key={title}>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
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
