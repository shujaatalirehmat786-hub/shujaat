import GlassHero from "../components/glass-hero";
import Portfolio from "../components/portfolio";
import styles from "./portfolio.module.css";
import { profile } from "./site";

export default function Home() {
  return (
    <main id="top" className={styles.page}>
      <GlassHero />
      <Portfolio />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
      }} />
    </main>
  );
}
