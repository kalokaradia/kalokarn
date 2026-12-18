
export const siteConfig = {
  name: "kaloka",
  title: "kaloka — student, web developer & technology enthusiast",

  description:
    "the personal homepage of kaloka, a student and web developer interested in programming, technology, and building things for the web. explore his interests, experiments, and journey through code.",

  url: "https://www.kalokarn.my.id",

  locale: "id_ID",
  language: "id",
  timezone: "Asia/Jakarta",

  author: {
    name: "Kaloka Radia Nanda",
    email: "kalokaradia@gmail.com",
    image: "/images/android-chrome-512x512.png",
    bio: "personal homepage of kaloka.",
  },

  social: {
    github: "https://github.com/kalokaradia",
    instagram: "https://instagram.com/kalokaradia",
    linkedin: "https://www.linkedin.com/in/kaloka-radia-nanda-b3ab73366/",
    // x: "",
    // youtube: "",
  },

  seo: {
    defaultImage: "/images/og-image.png",
    defaultImageAlt: "kaloka's personal homepage",
    twitterCard: "summary_large_image" as const,
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  },

  appearance: {
    themeColor: "#f5f2eb",
    backgroundColor: "#f5f2eb",
    colorScheme: "light" as const,
  },

  assets: {
    favicon: "/icons/favicon.ico",
    favicon16: "/icons/favicon-16x16.png",
    favicon32: "/icons/favicon-32x32.png",
    appleTouchIcon: "/icons/apple-touch-icon.png",
    manifest: "/site.webmanifest",
  },

  copyright: {
    holder: "Kaloka Radia Nanda",
    startYear: 2026,
  },
} as const;
