import SlideFrame from "@/components/deck/slideframe";
import styles from "./sourcesslide.module.css";

const sources = [
  {
    title: "SEO Starter Guide",
    publisher: "Google Search Central",
    use: "SEO fundamentals: crawlability, content structure, internal links, and helping search engines understand pages.",
    href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  },
  {
    title: "AI Features and Your Website",
    publisher: "Google Search Central",
    use: "Official guidance on how AI Overviews and AI Mode relate to website owners, indexing, and search visibility.",
    href: "https://developers.google.com/search/docs/appearance/ai-features",
  },
  {
    title: "Structured Data Intro",
    publisher: "Google Search Central",
    use: "Schema markup, JSON-LD, and machine-readable context for products, organizations, articles, and FAQs.",
    href: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
  },
  {
    title: "Generative AI Content Guidance",
    publisher: "Google Search Central",
    use: "How to use AI in content creation without producing low-value, scaled, or unhelpful pages.",
    href: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
  },
  {
    title: "Overview of OpenAI Crawlers",
    publisher: "OpenAI Documentation",
    use: "Explains OpenAI crawlers, including OAI-SearchBot, and how crawler access relates to ChatGPT Search visibility.",
    href: "https://developers.openai.com/api/docs/bots",
  },
  {
    title: "Bing Webmaster Guidelines",
    publisher: "Microsoft Bing",
    use: "Guidance for indexing, ranking, Copilot, grounding results, and citations across Bing search experiences.",
    href: "https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a",
  },
  {
    title: "AI in Search: Going Beyond Information to Intelligence",
    publisher: "Google Blog",
    use: "Background on AI Mode, reasoning, follow-up questions, multimodal search, and helpful links to the web.",
    href: "https://blog.google/products-and-platforms/products/search/google-search-ai-mode-update/",
  },
  {
    title: "How Generative AI Disrupts Search",
    publisher: "arXiv Research Paper",
    use: "Research context on how AI Overviews and generative search retrieve and present sources differently from normal search.",
    href: "https://arxiv.org/abs/2604.27790",
  },
];

export default function SourcesSlide() {
  return (
    <SlideFrame number="11" kicker="Research Base">
      <section className={styles.layout}>
        <div className={styles.intro}>
          <h1 className="fade-2">Sources used to build this strategy.</h1>

          <p className={`${styles.lead} fade-3`}>
            I used mostly primary sources from Google, OpenAI, and Microsoft,
            then added one research paper for outside context on how generative
            search changes visibility and citations.
          </p>
        </div>

        <div className={`${styles.grid} fade-4`}>
          {sources.map((source) => (
            <a
              className={styles.source}
              href={source.href}
              target="_blank"
              rel="noreferrer"
              key={source.title}
            >
              <span>{source.publisher}</span>
              <h2>{source.title}</h2>
              <p>{source.use}</p>
            </a>
          ))}
        </div>
      </section>
    </SlideFrame>
  );
}
