// ==========================================
// Site-wide structured data (JSON-LD @graph)
// - organizationNode + websiteNode  -> every page (layout.js)
// - localBusinessNode + homeWebPageNode + homeFaqNode -> homepage (page.js)
// Nodes reference each other by @id, so together they form one graph.
// ==========================================

const SITE_URL = "https://www.surajplasticindustries.in";
const LOGO_URL = `${SITE_URL}/logo.png`;

const address = {
  "@type": "PostalAddress",
  streetAddress: "D-18, Naresh Park Extension, Nangloi",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110041",
  addressCountry: "IN",
};

// Homepage FAQs — rendered by components/Faq.jsx AND used for the FAQPage schema,
// so the visible questions and the schema always stay in sync.
export const homeFaqs = [
  {
    question: "Who is the best stretch blow moulding machine manufacturer in India?",
    answer:
      "Suraj Plastic Industries is a leading Stretch Blow Moulding Machine Manufacturer in Delhi, India, with over 40 years of experience since 1982, PET stretch blow moulding machines since 1997, ISO 9001:2015 certification, and 4000+ machines sold across India and abroad.",
  },
  {
    question: "What types of stretch blow moulding machines does Suraj Plastic Industries manufacture?",
    answer:
      "Suraj Plastic Industries manufactures Semi Automatic Stretch Blow Moulding Machines, High Speed Semi Automatic machines, Automatic Hand Feed Blow Moulding Machines, Fully Automatic Stretch Blow Moulding Machines and PET Jar Making Machines, with bottle and jar sizes from 50 ml up to 25 litres.",
  },
  {
    question: "What is the difference between a semi automatic and a fully automatic stretch blow moulding machine?",
    answer:
      "In a semi automatic stretch blow moulding machine the operator loads heated preforms and removes bottles, giving up to 700 bottles per hour at a lower investment. A fully automatic stretch blow moulding machine feeds preforms and discharges bottles automatically, with outputs up to 6,000 bottles per hour.",
  },
  {
    question: "What is an automatic hand feed blow moulding machine?",
    answer:
      "An automatic hand feed blow moulding machine is a PET stretch blow moulding machine in which the operator feeds preforms by hand while stretching, blowing and ejection run automatically. Suraj Plastic Industries' SAB-HF series produces up to 5,400 bottles per hour for 50 ml to 7 litre bottles.",
  },
  {
    question: "Does Suraj Plastic Industries make mineral water bottle making machines?",
    answer:
      "Yes. Suraj Plastic Industries is a Mineral Water Bottle Making Machine Manufacturer offering semi automatic, automatic hand feed and fully automatic PET machines for 200 ml to 2 litre water bottles, and large-container machines for 20 litre water jars.",
  },
  {
    question: "What products can be made using these blow moulding machines?",
    answer:
      "These machines can produce PET bottles and jars for packaged drinking water, 20-litre water jars, soft drinks (CSD), edible oil, cosmetics, liquid detergents, pharmaceutical liquids, baby feeding bottles, lubricants, and more.",
  },
  {
    question: "Does Suraj Plastic Industries export blow moulding machines internationally?",
    answer:
      "Yes, Suraj Plastic Industries exports its blow moulding machines to 12+ countries, in addition to serving customers across India.",
  },
  {
    question: "Is Suraj Plastic Industries a certified manufacturer?",
    answer:
      "Yes, Suraj Plastic Industries is an ISO 9001:2015 certified company, also recognized by FIEO, MSME, and UK certification bodies.",
  },
  {
    question: "Does Suraj Plastic Industries provide installation and after-sales support?",
    answer:
      "Yes, the company provides complete installation and commissioning support across India and globally, along with ongoing maintenance, machine upgrades, and after-sales technical assistance.",
  },
  {
    question: "Can Suraj Plastic Industries customize a blow moulding machine for specific production needs?",
    answer:
      "Yes, the company offers consultation and customization services, helping clients select and configure the right machine model based on their required output, bottle size, and industry application.",
  },
  {
    question: "How many years of experience does Suraj Plastic Industries have?",
    answer:
      "Suraj Plastic Industries has been in operation since 1982 and has been manufacturing PET Preform Stretch Blow Moulding Machines specifically since 1997.",
  },
  {
    question: "How many machines has Suraj Plastic Industries sold so far?",
    answer:
      "Suraj Plastic Industries has sold over 4000 blow moulding machines to date, serving customers across India and internationally.",
  },
  {
    question: "Where is Suraj Plastic Industries located?",
    answer:
      "Suraj Plastic Industries is located at D-18, Naresh Park Extension, Nangloi, New Delhi - 110041, and serves customers across Delhi NCR, India, and internationally.",
  },
];

export const organizationNode = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Suraj Plastic Industries",
  alternateName: "Suraj Plastic",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    caption: "Suraj Plastic Industries",
  },
  image: LOGO_URL,
  description:
    "Suraj Plastic Industries is a Stretch Blow Moulding Machine Manufacturer in Delhi, India, established in 1982 and building PET preform stretch blow moulding machines since 1997. Semi automatic, automatic hand feed and fully automatic PET machines for bottles and jars from 50 ml to 25 litres.",
  foundingDate: "1982",
  slogan: "Stretch Blow Moulding Machine Manufacturer in India",
  email: "info@surajplasticindustries.in",
  telephone: "+91-9871494249",
  address,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9871494249",
      contactType: "sales",
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Hindi"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-9999886068",
      contactType: "customer support",
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Hindi"],
    },
  ],
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Place", name: "Worldwide" },
  ],
  knowsAbout: [
    "Stretch Blow Moulding Machine",
    "PET Preform Stretch Blow Moulding Machine",
    "Semi Automatic Stretch Blow Moulding Machine",
    "Fully Automatic Stretch Blow Moulding Machine",
    "Automatic Hand Feed Blow Moulding Machine",
    "PET Jar Making Machine",
    "Mineral Water Bottle Making Machine",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "ISO 9001:2015 Certified",
      credentialCategory: "certification",
    },
  ],
  memberOf: {
    "@type": "Organization",
    name: "FIEO (Federation of Indian Export Organisations)",
  },
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Suraj Plastic Industries",
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const offer = (name, slug) => ({
  "@type": "Offer",
  itemOffered: {
    "@type": "Product",
    name,
    url: `${SITE_URL}/products/${slug}`,
  },
});

export const localBusinessNode = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "Suraj Plastic Industries",
  url: `${SITE_URL}/`,
  image: LOGO_URL,
  logo: LOGO_URL,
  description:
    "Manufacturer of PET stretch blow moulding machines at Nangloi, New Delhi. Serving Delhi NCR including Noida, Gurugram, Faridabad, Ghaziabad and Greater Noida, as well as customers across India and 12+ countries.",
  telephone: "+91-9871494249",
  email: "info@surajplasticindustries.in",
  priceRange: "₹₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Bank Transfer, Cheque",
  address,
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Suraj+Plastic+Industries+Nangloi+New+Delhi",
  areaServed: [
    { "@type": "City", name: "Delhi" },
    { "@type": "City", name: "Noida" },
    { "@type": "City", name: "Gurugram" },
    { "@type": "City", name: "Faridabad" },
    { "@type": "City", name: "Ghaziabad" },
    { "@type": "City", name: "Greater Noida" },
    { "@type": "Country", name: "India" },
  ],
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Stretch Blow Moulding Machines",
    itemListElement: [
      offer("Semi Automatic Stretch Blow Moulding Machine", "semi-automatic-pet-stretch-blow-moulding-machine"),
      offer("High Speed PET Preform Stretch Blow Moulding Machine", "high-speed-pet-preform-stretch-blow-moulding-machine"),
      offer("Automatic Hand Feed PET Preform Stretch Blow Moulding Machine", "automatic-hand-feed-pet-perform-stretch-blow-moulding-machine"),
      offer("Fully Automatic Stretch Blow Moulding Machine", "fully-automatic-pet-stretch-blow-moulding-machine-manufacturer"),
      offer("PET Jar Making Machine", "pet-jar-making-machine"),
    ],
  },
};

export const homeWebPageNode = {
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: "Stretch Blow Moulding Machine Manufacturer | Suraj Plastic",
  description:
    "Stretch Blow Moulding Machine Manufacturer in Delhi, India since 1997. Semi automatic, hand feed & fully automatic PET machines. 4000+ sold. Get a quote.",
  inLanguage: "en-IN",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  primaryImageOfPage: { "@id": `${SITE_URL}/#logo` },
};

export const homeFaqNode = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  isPartOf: { "@id": `${SITE_URL}/#webpage` },
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export const toGraph = (...nodes) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
