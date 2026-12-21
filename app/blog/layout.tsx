import ContactFooter from "../../components/contact-footer";
import { SiteHeader } from "../../components/site-header";
import shared from "../portfolio.module.css";
import styles from "./blog.module.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="top" className={`${shared.page} ${styles.shell}`}>
      <SiteHeader homePath="/" />
      <div className={shared.body}>
        <div className={styles.content}>{children}</div>
        <ContactFooter />
      </div>
    </main>
  );
}
