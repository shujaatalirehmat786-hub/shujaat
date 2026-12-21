import s from "../app/portfolio.module.css";

const email = "shujaatalirehmat786@gmail.com";
const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

export default function ContactFooter() {
  return (
    <footer id="contact">
      <p className={s.label}>06 / Contact</p><h2>Let’s talk.</h2>
      <a href={gmailCompose} target="_blank" rel="noreferrer"
        aria-label={`Email ${email} in Gmail (opens in a new tab)`}
        title="Compose in Gmail">
        {email} ↗
      </a>
      <br />
      <a href="https://wa.me/923475638070" target="_blank" rel="noreferrer">WhatsApp · 0347 5638070 ↗</a>
      <div>
        <nav aria-label="Social profiles" className="flex flex-wrap gap-x-6">
          <a href="/blog">Blog →</a>
          <a href="https://www.linkedin.com/in/shujaat-ali-rehmat-2ab917327/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://www.instagram.com/shujaatalirehmat/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://www.upwork.com/freelancers/~01ee184c63b10f9a4c?mp_source=share" target="_blank" rel="noreferrer">Upwork ↗</a>
        </nav>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
