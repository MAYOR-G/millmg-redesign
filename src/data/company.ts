export type SiteImage = {
  src: string;
  alt: string;
  source?: string;
};

export const siteUrl = "https://www.millmg.co.uk";

export const company = {
  name: "Millennium Manufacturing Group",
  shortName: "MMG",
  phone: "0121 553 7491",
  phoneHref: "tel:+441215537491",
  email: "enquiries@millmg.co.uk",
  emailHref: "mailto:enquiries@millmg.co.uk",
  description:
    "A single-source West Midlands manufacturing group for pressed metal components, machined parts, tube and wire forms, welded assemblies and complex production requirements.",
  companies: ["Millennium Pressed Metal", "Millennium Assemblies"],
  facilities: [
    {
      name: "Millennium Pressed Metal Ltd.",
      lines: ["Union Street", "West Bromwich", "West Midlands", "B70 6BP"],
    },
    {
      name: "Millennium Assemblies Ltd.",
      lines: ["Granby Avenue", "Garretts Green", "Birmingham", "B33 0TJ"],
    },
  ],
  stats: [
    { value: 20, suffix: "M+", label: "parts produced yearly" },
    { value: 80, suffix: "", label: "skilled people" },
    { value: 70, suffix: "+", label: "presses across the group" },
    { value: 2, suffix: "", label: "West Midlands facilities" },
  ],
  capabilities: [
    "Presswork",
    "Toolmaking",
    "CNC / Assembly",
    "Tube / Wire Forming",
    "MIG / TIG / Robotic Welding",
    "Complex Assemblies",
  ],
} as const;

export const productionJourney = [
  { step: "01", title: "Concept", text: "Early-stage engineering input and product development." },
  { step: "02", title: "Prototype", text: "Prototype production and design issue identification." },
  { step: "03", title: "Tooling", text: "New, modified and refurbished tooling support." },
  { step: "04", title: "Manufacture", text: "Presswork, machining, tube and wire forming." },
  { step: "05", title: "Assembly", text: "Welding, secondary operations and complex assembly." },
  { step: "06", title: "Inspect", text: "Quality systems, metrology and PPAP documentation." },
] as const;

export const sourceImages = {
  logo: { src: "/images/source/mmg-logo.png", alt: "Millennium Manufacturing Group logo" },
  hero: { src: "/images/source/slide-presswork.webp", alt: "Large metal press operating on the MMG factory floor" },
  factory: { src: "/images/source/slide-factory.webp", alt: "Industrial production area at Millennium Manufacturing Group" },
  components: { src: "/images/source/slide-components.webp", alt: "Finished pressed metal components manufactured by MMG" },
  about: { src: "/images/source/about-header.webp", alt: "Metal manufacturing equipment inside an MMG facility" },
  quality: { src: "/images/source/quality-header.webp", alt: "Engineering inspection and quality measurement equipment" },
  capacity: { src: "/images/source/toolmaking-header.webp", alt: "Heavy manufacturing machinery demonstrating MMG production capacity" },
  presswork: { src: "/images/source/presswork-header.webp", alt: "Industrial presswork machinery producing precision metal parts" },
  toolmaking: { src: "/images/source/toolmaking-header.webp", alt: "Toolmaking machinery in a West Midlands manufacturing facility" },
  cnc: { src: "/images/source/cnc-assembly-header.webp", alt: "CNC machining and assembly equipment" },
  cncDetail: { src: "/images/source/cnc-detail.webp", alt: "Close-up of CNC machining operations" },
  tube: { src: "/images/source/tube-forming.webp", alt: "Tube and wire forming production cell" },
  sectors: { src: "/images/source/markets.webp", alt: "Pressed and formed components for multiple industrial sectors" },
  productDevelopment: { src: "/images/source/product-development-header.webp", alt: "Product development and prototype engineering work" },
} satisfies Record<string, SiteImage>;
