export const site = {
  url: "https://www.shujaatalirehmat.com/",
  name: "Shujaat Ali Rehmat",
  title: "Shujaat Ali Rehmat — Full-Stack Developer",
  description: "Shujaat Ali Rehmat is a full-stack developer based in Pakistan building Next.js websites, custom WordPress features and WooCommerce stores for clients worldwide.",
  portrait: "/images/Base_image_desktop.png",
};

export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": site.url + "#profile",
  url: site.url,
  name: site.title,
  description: site.description,
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    "@id": site.url + "#person",
    name: site.name,
    url: site.url,
    image: new URL(site.portrait, site.url).href,
    jobTitle: "Full-Stack Developer",
    workLocation: ["Islamabad", "Rawalpindi"].map(name => ({
      "@type": "City", name, containedInPlace: { "@type": "Country", name: "Pakistan" },
    })),
    knowsAbout: ["Full-stack development", "React.js", "JavaScript", "WooCommerce", "WordPress", "Next.js", "Social media marketing", "Meta Ads", "Graphic design", "Search engine optimization"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "SZABIST University, Islamabad" },
    sameAs: [
      "https://www.linkedin.com/in/shujaat-ali-rehmat-2ab917327/",
      "https://www.instagram.com/shujaatalirehmat/",
      "https://www.upwork.com/freelancers/~01ee184c63b10f9a4c",
    ],
  },
};
