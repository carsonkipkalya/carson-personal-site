export type JsonLdNode = Record<string, unknown>;

export const SITE_URL = "https://carsonkipkalya.netlify.app";
export const SITE_NAME = "Carson Kipkalya";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-carson-kipkalya.png`;
export const DEFAULT_OG_IMAGE_ALT =
  "Carson Kipkalya — software, websites, and experiments";

export const SOCIAL_PROFILE_URLS = [
  "https://github.com/carsonkipkalya",
  "https://ke.linkedin.com/in/carson-kipkalya-869806351",
  "https://x.com/carsonkipkalya",
  "https://carsonkipkalya.substack.com/",
] as const;

export const personSchema: JsonLdNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  givenName: "Carson",
  familyName: "Kipkalya",
  url: `${SITE_URL}/`,
  image: DEFAULT_OG_IMAGE,
  jobTitle: "Computer science student",
  homeLocation: {
    "@type": "Place",
    name: "Nairobi, Kenya",
  },
  description:
    "Computer science student interested in software, AI and emerging technology, engineering, robotics, embedded systems, writing, design, economics, entrepreneurship, and philosophy. Builds websites, landing pages, and small software projects.",
  disambiguatingDescription:
    "Computer science student and builder based in Nairobi, Kenya, who publishes websites, software projects, and writing as Carson Kipkalya.",
  knowsAbout: [
    "Computer science",
    "Software development",
    "Web development",
    "Artificial intelligence",
    "Emerging technology",
    "Engineering",
    "Robotics",
    "Embedded systems",
    "Writing",
    "Design",
    "Economics",
    "Entrepreneurship",
    "Philosophy",
  ],
  sameAs: [...SOCIAL_PROFILE_URLS],
};

export const websiteSchema: JsonLdNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: ["Carson Kipkalya", "carsonkipkalya"],
  description:
    "The personal website of Carson Kipkalya: selected software and web projects, writing, and ways to get in touch.",
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function profilePageGraph({
  title,
  description,
}: {
  title: string;
  description: string;
}): JsonLdNode[] {
  return [
    personSchema,
    websiteSchema,
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: title,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": PERSON_ID },
      inLanguage: "en",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        caption: DEFAULT_OG_IMAGE_ALT,
      },
    },
  ];
}

export function detailPageGraph({
  path,
  title,
  pageTitle,
  description,
  contentType,
  genre,
  keywords,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  sameAs,
  datePublished,
}: {
  path: string;
  title: string;
  pageTitle?: string;
  description: string;
  contentType: "project" | "writing";
  genre: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  sameAs?: string[];
  datePublished?: string;
}): JsonLdNode[] {
  const pageUrl = absoluteUrl(path);
  const workId = `${pageUrl}#creativework`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const imageUrl = absoluteUrl(image);
  const homeLabel = "Home";
  const sectionLabel = contentType === "project" ? "Selected work" : "Writing";
  const sectionUrl = `${SITE_URL}/#${contentType === "project" ? "work" : "writing"}`;

  const creativeWork: JsonLdNode = {
    "@type": "CreativeWork",
    "@id": workId,
    name: title,
    headline: title,
    description,
    url: pageUrl,
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    copyrightHolder: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    genre,
    inLanguage: "en",
    isAccessibleForFree: true,
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      caption: imageAlt,
    },
  };

  if (keywords && keywords.length > 0) creativeWork.keywords = keywords;
  if (sameAs && sameAs.length > 0) creativeWork.sameAs = sameAs;
  if (datePublished) creativeWork.datePublished = datePublished;

  return [
    personSchema,
    websiteSchema,
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle ?? title,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": workId },
      breadcrumb: { "@id": breadcrumbId },
      inLanguage: "en",
    },
    creativeWork,
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: homeLabel,
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: sectionLabel,
          item: sectionUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: title,
          item: pageUrl,
        },
      ],
    },
  ];
}
