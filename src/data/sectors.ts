import { sourceImages, type SiteImage } from "./company";

export type Sector = {
  name: string;
  description: string;
  capabilities: string[];
  image: SiteImage;
};

const sectorImages: Record<string, SiteImage> = {
  Automotive: { src: "/images/source/slide-components.webp", alt: "Precision pressed metal components suitable for automotive production" },
  Construction: { src: "/images/source/presswork-header.webp", alt: "Heavy presswork machinery used to manufacture construction components" },
  "Domestic Goods": { src: "/images/source/slide-factory.webp", alt: "Production line for consistent high-volume metal components" },
  Electronics: { src: "/images/source/cnc-detail.webp", alt: "CNC machining of accurate metal components and brackets" },
  Rail: { src: "/images/source/toolmaking-header.webp", alt: "Heavy engineering equipment supporting rail component manufacture" },
  Security: { src: "/images/source/tube-forming.webp", alt: "Formed and fabricated metal components for robust applications" },
};

export const sectors: Sector[] = [
  { name: "Automotive", description: "Pressed, machined, formed and assembled components used across cars, buses and commercial vehicles.", capabilities: ["Presswork", "Wire forms", "Tube bending", "Welded assemblies"], image: sectorImages.Automotive },
  { name: "Construction", description: "Repeatable brackets and structural components for construction and mezzanine applications.", capabilities: ["Heavy-gauge presswork", "Toolmaking", "Welding", "Volume supply"], image: sectorImages.Construction },
  { name: "Domestic Goods", description: "Consistent production parts and assemblies for high-volume domestic product requirements.", capabilities: ["Progression presswork", "Secondary operations", "Assembly"], image: sectorImages["Domestic Goods"] },
  { name: "Electronics", description: "Accurate brackets, housings and pressed components for electronics and electrical equipment.", capabilities: ["Intricate pressings", "CNC machining", "Inspection"], image: sectorImages.Electronics },
  { name: "Rail", description: "Quality-led metal components and assemblies for demanding rail-sector supply chains.", capabilities: ["Presswork", "Welded assembly", "PPAP documentation"], image: sectorImages.Rail },
  { name: "Security", description: "Robust formed and fabricated parts for security-related products and systems.", capabilities: ["Toolmaking", "Presswork", "Machining", "Assembly"], image: sectorImages.Security },
];

export const sectorsHero = sourceImages.sectors;
