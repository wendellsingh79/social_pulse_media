
export const SITE_CONFIG = {
  name: "Social Pulse Media Inc.",
  description: "Professional social media marketing agency in Ajax, Ontario serving the GTA & Durham region.",
  url: "https://socialpulsemedia.ca",
  ogImage: "/images/og-image.jpg",
  twitter: "@socialpulsemedia",
  keywords: [
    "social media marketing Ajax",
    "content creation GTA", 
    "Instagram management Toronto",
    "TikTok marketing Durham",
    "YouTube shorts agency GTA",
    "social media agency Ontario",
    "small business marketing Ajax"
  ]
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
] as const;

export const ANALYTICS_EVENTS = {
  CTA_BOOK_CONSULT_CLICK: "cta_book_consult_click",
  LEADMAGNET_SUBMIT: "leadmagnet_submit", 
  PRICING_SELECT: "pricing_select",
  CONTACT_SUBMIT: "contact_submit",
  SERVICE_VIEW: "service_view",
  CASE_STUDY_VIEW: "case_study_view"
} as const;
