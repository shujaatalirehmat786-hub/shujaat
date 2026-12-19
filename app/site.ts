export const site = {
  url: "https://www.shujaatalirehmat.com/",
  name: "Shujaat Ali Rehmat",
  title: "Shujaat Ali Rehmat | Web Developer & Digital Marketer",
  description: "Explore Shujaat Ali Rehmat’s WordPress development, social media marketing and graphic design work. Based in Islamabad and Rawalpindi, serving clients worldwide.",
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
    jobTitle: "Website Developer and Creative Content Specialist",
    workLocation: ["Islamabad", "Rawalpindi"].map(name => ({
      "@type": "City", name, containedInPlace: { "@type": "Country", name: "Pakistan" },
    })),
    knowsAbout: ["WordPress", "Next.js", "Social media marketing", "Meta Ads", "Graphic design", "Search engine optimization"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "SZABIST University, Islamabad" },
    sameAs: [
      "https://www.linkedin.com/in/shujaat-ali-rehmat-2ab917327/",
      "https://www.instagram.com/shujaatalirehmat/",
      "https://www.upwork.com/freelancers/~01ee184c63b10f9a4c",
    ],
  },
};
