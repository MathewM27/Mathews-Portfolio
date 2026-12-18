import { CONTACT, DEFAULT_DESCRIPTION, JOB_TITLE, SITE_NAME, SITE_URL } from "@/lib/site"

const SITE = SITE_URL

const dubai = {
  "@type": "Place",
  name: "Dubai, United Arab Emirates",
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
}

const nairobi = {
  "@type": "Place",
  name: "Nairobi, Kenya",
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
}

const areaServed = [
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Kenya" },
  { "@type": "City", name: "Dubai" },
  { "@type": "City", name: "Abu Dhabi" },
  { "@type": "City", name: "Nairobi" },
]

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: SITE_NAME,
  url: SITE,
  image: `${SITE}/bg.jpg`,
  email: `mailto:${CONTACT.email}`,
  jobTitle: JOB_TITLE,
  description:
    "Freelance full-stack developer and AI engineer based in Dubai, UAE and Nairobi, Kenya, building custom business software, dashboards and AI automation for clients in aviation, automotive, hospitality and real estate.",
  address: dubai.address,
  homeLocation: [dubai, nairobi],
  workLocation: [dubai, nairobi],
  knowsAbout: [
    "Go",
    "Distributed Systems",
    "Backend Engineering",
    "Full-Stack Web Development",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "Real-time Systems",
    "MQTT",
    "WebSockets",
    "React Native",
    "Docker",
    "AI Integration",
    "Retrieval-Augmented Generation",
  ],
  knowsLanguage: ["en"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Middlesex University",
  },
  sameAs: [CONTACT.github, CONTACT.linkedin],
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE}/#service`,
  name: `${SITE_NAME} — Software Engineering`,
  url: SITE,
  image: `${SITE}/opengraph-image`,
  description: DEFAULT_DESCRIPTION,
  founder: { "@id": `${SITE}/#person` },
  address: dubai.address,
  areaServed,
  knowsLanguage: ["en"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software engineering services",
    itemListElement: [
      "Custom business software and dashboards",
      "Full-stack web application development",
      "AI integration and business automation",
      "Payment integrations (M-Pesa, Stripe)",
      "Mobile apps with React Native",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, areaServed },
    })),
  },
  sameAs: [CONTACT.github, CONTACT.linkedin],
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: SITE_NAME,
  inLanguage: "en",
  publisher: { "@id": `${SITE}/#person` },
}

export default function JsonLd() {
  return (
    <>
      {[personSchema, serviceSchema, websiteSchema].map((schema) => (
        <script
          key={schema["@id"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}
