import s from "../app/portfolio.module.css";

const roles = [
  ["Dec 2025 – Present", "AONEPOS Software Solutions", "WordPress Developer", "I modernize WordPress sites, develop custom themes and plugins, and improve security, search visibility and Core Web Vitals."],
  ["2022 – Present", "Independent practice", "Website Developer & Digital Content Specialist", "I work remotely with international clients on business websites, online stores, lead generation and creative campaigns. I also manage hosting, migrations and ongoing maintenance."],
  ["2023 – 2026", "Webloop", "Custom Web Developer", "I translated designs into responsive interfaces using HTML, CSS, JavaScript and Next.js, refining how components worked across devices."],
  ["Aug 2024 – 2025", "Novamind SMC Pvt Ltd", "SEO & WordPress Developer", "I built WordPress landing pages with Elementor and custom code, then refined page structure, analytics and inquiry forms."],
  ["Jun 2024 – Sep 2025", "Dallas Apartments", "Marketing Manager", "I managed apartment websites and planned local search and social campaigns for Dallas and DeSoto, Texas. I also supported Meta Ads and wrote promotions for leasing offers."],
];

const work = [
  ["01", "Social media marketing", "I plan social media content and run Meta Ads (Facebook and Instagram) for apartment communities in Dallas and DeSoto. I track which campaigns bring in real leasing leads and use those results to make the next one better."],
  ["02", "Web Developer", "I build responsive Custom / WordPress websites with custom themes and plugins. I focus on fast loading, Core Web Vitals, mobile-friendly layouts and on-page SEO so every site is easy to find and easy to use."],
  ["03", "GRAPHIC DESIGN", "I design social media posts, ad creatives and website graphics in Figma, Photoshop and Illustrator. Every design follows the brand's look, so the ads, posts and landing pages all feel like one business."],
];

const process = [
  ["Plan the visitor’s path", "I start with the action a visitor needs to take, like asking about an apartment or finding a product. That shapes the page structure, copy and calls to action."],
  ["Design and develop", "I use WordPress, Elementor Pro and ACF for editable sites, WooCommerce for stores, and HTML, CSS, JavaScript and Next.js for custom interfaces."],
  ["Launch and measure", "I check responsive layouts, speed and on-page SEO before launch. I manage staging, DNS and SSL, then use Search Console and Google Analytics to review search traffic and visitor behavior."],
  ["Keep content current", "I plan content calendars, make campaign graphics in Photoshop, Illustrator and Canva, and edit reels in CapCut. I also handle backups, updates and technical maintenance."],
];

function Drawing({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 270" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M18 23h10m-5-5v10m309-5h10m-5-5v10M18 247h10m-5-5v10m309-5h10m-5-5v10" />
      <circle cx="180" cy="135" r="105" strokeDasharray="2 5" opacity=".5"/>
      {index === 0 && <g transform="rotate(-16 180 135)">
        <path fill="#98caeb" d="M109 139h36l14 78h-30Z"/>
        <path fill="#f6fcff" d="M110 98h42l88-43v141l-88-43h-42a27.5 27.5 0 0 1 0-55Z"/>
        <ellipse cx="240" cy="125.5" rx="20" ry="70.5" fill="#a6d6f3"/>
        <path d="M119 98v55m8-55v55m25-55v55m120-28h30m-35-23 23-14m-23 61 23 14"/>
      </g>}
      {index === 1 && <g transform="translate(180 135) skewY(-12)">
        <rect x="-91" y="-67" width="196" height="150" rx="7" fill="#97c9e9"/>
        <rect x="-103" y="-80" width="196" height="150" rx="7" fill="#f6fcff"/>
        <path d="M-103-54H93M-90-67h6m7 0h6m7 0h6M-83-30h69m-69 12h54M-83-6h46M-83 7h55"/>
        <path fill="#a6d6f3" d="M-83 28h42v15h-42ZM3-32h70v77H3Z"/>
        <path d="m3 30 24-25 17 17 10-10 19 18"/><circle cx="51" cy="-12" r="8"/>
      </g>}
      {index === 2 && <g>
        <path d="M75 173C75 25 285 25 285 173M75 173h210" strokeDasharray="4 4"/>
        <path fill="#f6fcff" d="M180 62 124 157l26 33h60l26-33Z"/>
        <path fill="#9bcdec" d="M180 62v68l30 60 26-33ZM144 190h72v24h-72Z"/>
        <circle cx="180" cy="139" r="10" fill="#c7e4fa"/>
        <path d="M86 62h188M144 198h72"/>
        {[86,180,274].map(x=><rect key={x} x={x-5} y="57" width="10" height="10" fill="#effaff"/>)}
      </g>}
    </svg>
  );
}

export default function Portfolio() {
  return (
    <div className={s.body}>
      <section id="About" className={s.split}>
        <div><p className={s.label}>01 / About</p><h2>Shujaat Ali<br/>Rehmat</h2></div>
        <div className={s.bio}>
          <p>I’m a web developer and creative content specialist based in Rawalpindi and Islamabad, Pakistan.</p>
          <p>Since 2022, I’ve worked remotely with international clients on more than 80 websites and landing pages. I build WordPress and Next.js sites, improve search visibility and create graphics and videos for social media campaigns.</p>
          <a href="#contact">Get in touch ↓</a>
        </div>
      </section>
      <section id="Work" className={s.work}>
        <p className={s.label}>02 / Selected work</p>
        <h2>What I build</h2>
        <div className={s.gallery}>
          {work.map(([label,title,copy],i)=><article key={title}>
            <Drawing index={i}/><p className={s.label}>{label}</p><h3>{title}</h3><p>{copy}</p>
          </article>)}
        </div>
      </section>
      <section id="Process" className={s.split}>
        <div><p className={s.label}>03 / Process</p><h2>How I work</h2>
          <a href="#notes">Read my development notes ↓</a>
        </div>
        <div>
          {process.map(([title,copy],i)=><details key={title} open={i===0}><summary>{title}</summary><p>{copy}</p></details>)}
          <h3 id="notes" className="pt-12 pb-4">Development notes</h3>
          <details id="wordpress-speed">
            <summary>WordPress speed and Core Web Vitals</summary>
            <p>Start with the page visitors actually land on. If the main image appears late, check when the browser requests it and whether a smaller file would work. Reserve space for images so the layout stays still. Test the menu and inquiry form on a phone to catch slow responses that a page load test can miss.</p>
          </details>
          <details id="woocommerce">
            <summary>Launching a WooCommerce store</summary>
            <p>Place a test order on a phone before launch. Check the shipping cost, payment confirmation, stock change and receipt. Then cancel the order and verify the refund flow. A working product page only covers the first step.</p>
          </details>
          <details id="migration">
            <summary>Planning a website migration</summary>
            <p>Back up the database and files, restore them on staging and check important URLs before switching hosts. For a live store, plan how to transfer orders placed during the move. Keep the old host available until forms, checkout and redirects work on the new one.</p>
          </details>
        </div>
      </section>
      <section id="Experiments" className={s.experiments}>
        <p className={s.label}>04 / Experiments</p>
        <h2>From prompt to reel</h2>
        <p>I experiment with AI-generated video for short promotions. I start with a written prompt, then use CapCut to adjust the pacing, add captions and cut clips into a reel for social media.</p>
        <svg viewBox="0 0 360 100" aria-hidden="true">{Array.from({length:120},(_,i)=>{
          const h=4+Math.abs(Math.sin(i*.21)*Math.cos(i*.065)*Math.sin(i*1.31))*94;
          return <rect key={i} x={3*i} y={50-h/2} width="1.4" height={h} rx=".7" fill="currentColor"/>;
        })}</svg>
      </section>
      <section id="experience">
        <p className={s.label}>05 / Background</p><h2>Experience</h2>
        {roles.map(([date,company,role,copy],i)=><article id={["aonepos","independent","webloop","novamind","dallas-apartments"][i]} className={s.row} key={company}>
          <p className={s.date}>{date}</p><div><h3>{company}</h3><p>{role}</p></div><p>{copy}</p>
        </article>)}
        <div className={s.row}><p className={s.date}>2021 – 2025</p><h3>SZABIST University, Islamabad</h3><p>Bachelor of Science in Computer Science</p></div>
      </section>
      <footer id="contact">
        <p className={s.label}>06 / Contact</p><h2>Let’s talk.</h2>
        <a href="mailto:shujaatalirehmat786@gmail.com">shujaatalirehmat786@gmail.com ↗</a>
        <br />
        <a href="https://wa.me/923475638070" target="_blank" rel="noreferrer">WhatsApp · 0347 5638070 ↗</a>
        <div>
          <nav aria-label="Social profiles" className="flex flex-wrap gap-x-6">
            <a href="https://www.linkedin.com/in/shujaat-ali-rehmat-2ab917327/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://www.instagram.com/shujaatalirehmat/" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href="https://www.upwork.com/freelancers/~01ee184c63b10f9a4c?mp_source=share" target="_blank" rel="noreferrer">Upwork ↗</a>
          </nav>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
