const retiredPages = {
  "/work": "Work",
  "/cv": "experience",
  "/contact": "contact",
  "/journal": "notes",
  "/journal/zero-downtime-migration": "migration",
  "/work/dallas-apartment-communities": "dallas-apartments",
  "/work/aonepos-web-modernisation": "aonepos",
  "/work/conversion-landing-pages": "novamind",
  "/work/custom-nextjs-interfaces": "webloop",
  "/work/woocommerce-store-launch": "woocommerce",
  "/work/zero-downtime-migrations": "migration",
};

/** @type {import('next').NextConfig} */
module.exports = {
  async redirects() {
    return [
      {
        source: "/journal/core-web-vitals-wordpress",
        destination: "/blog/core-web-vitals-wordpress",
        permanent: true,
      },
      ...Object.entries(retiredPages).map(([source, fragment]) => ({
        source, destination: "/#" + fragment, permanent: true,
      })),
    ];
  },
  async headers() {
    return ["/index.md", "/llms.txt"].map(source => ({
      source,
      headers: [
        { key: "X-Robots-Tag", value: "noindex" },
        { key: "Content-Type", value: source.endsWith(".md") ? "text/markdown; charset=utf-8" : "text/plain; charset=utf-8" },
      ],
    }));
  },
};
