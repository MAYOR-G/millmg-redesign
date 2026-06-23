import { sourceImages, type SiteImage } from "./company";

export type Service = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  strapline: string;
  summary: string;
  overview: string[];
  image: SiteImage;
  capabilities: string[];
  applications: string[];
  processes: string[];
  related: string[];
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "presswork",
    index: "01",
    title: "Precision Metal Presswork",
    shortTitle: "Presswork",
    strapline: "Flexibility, response and repeatable production.",
    summary: "Precision pressings and stampings from a broad range of presses spanning 25 to 350 tonnes.",
    overview: [
      "MMG produces pressed metal components for demanding applications using more than 70 progression coil-feed and single-action presses.",
      "Complete pressings can be produced from coil, from small intricate parts to larger complex components, with single-operation and multi-tool production options.",
    ],
    image: sourceImages.presswork,
    capabilities: ["25–350 tonne press range", "Progression coil-feed presswork", "Single-operation production", "Parts up to 12mm thick", "Bed areas up to 2000 × 1500mm", "Low and high-volume runs"],
    applications: ["Automotive components", "Construction brackets", "Electrical brackets", "Domestic goods", "Rail components", "Security products"],
    processes: ["Tool preparation", "Coil or blank feeding", "Progressive forming", "Secondary operations", "Inspection and release"],
    related: ["toolmaking-west-midlands", "cnc-assembly", "tube-wire-forming"],
    seoDescription: "Precision metal presswork from 25 to 350 tonnes, including progression pressings, single-operation parts and complex components from the West Midlands.",
  },
  {
    slug: "toolmaking-west-midlands",
    index: "02",
    title: "Toolmaking in the West Midlands",
    shortTitle: "Toolmaking",
    strapline: "New tools, modifications and refurbishment made practical.",
    summary: "Dedicated toolmaking support for new applications, component changes and dependable production introduction.",
    overview: [
      "MMG’s dedicated toolmaking department arranges tooling for new applications and modifies or refurbishes existing tooling where component designs change.",
      "The team works closely with customers and production teams to meet delivery schedules and support efficient product introduction.",
    ],
    image: sourceImages.toolmaking,
    capabilities: ["New application tooling", "Tool modifications", "Existing tool refurbishment", "Prototype-to-production support", "Delivery schedule coordination", "Presswork integration"],
    applications: ["New product introduction", "Design revisions", "Tool life extension", "Capacity transfer", "Limited-life components", "Production efficiency"],
    processes: ["Requirement review", "Tooling strategy", "Manufacture or modification", "Trial and prove-out", "Production handover"],
    related: ["presswork", "cnc-assembly"],
    seoDescription: "West Midlands toolmaking support for new presswork applications, tool modifications, refurbishment and prototype-to-production manufacturing.",
  },
  {
    slug: "cnc-assembly",
    index: "03",
    title: "CNC Machining & Assembly",
    shortTitle: "CNC / Assembly",
    strapline: "Secondary machining, welding and managed assembly.",
    summary: "Machined parts, mechanical and welded assemblies completed through dedicated West Midlands production cells.",
    overview: [
      "MMG provides mechanical and welded assemblies through dedicated production cells at its West Midlands facilities.",
      "Machining and six welding disciplines support secondary operations on metal pressings and the delivery of more complex, production-ready assemblies.",
    ],
    image: sourceImages.cnc,
    capabilities: ["CNC secondary machining", "Mechanical assembly", "MIG and TIG welding", "Arc, projection and stud welding", "Robotic welding", "Dedicated contract teams"],
    applications: ["Complex assemblies", "Machined pressings", "Welded subassemblies", "Just-in-time supply", "Volume fluctuations", "End-to-end contracts"],
    processes: ["Component manufacture", "CNC operations", "Welding", "Mechanical assembly", "Inspection and delivery"],
    related: ["presswork", "toolmaking-west-midlands", "tube-wire-forming"],
    seoDescription: "CNC machining, mechanical assembly and MIG, TIG, arc, projection, stud and robotic welding from MMG’s West Midlands facilities.",
  },
  {
    slug: "tube-wire-forming",
    index: "04",
    title: "Tube & Wire Forming",
    shortTitle: "Tube / Wire Forming",
    strapline: "Dedicated forming capability within one supply route.",
    summary: "Tube bending and single or double-head wire forming integrated with wider MMG manufacturing services.",
    overview: [
      "MMG operates a dedicated cell for wire forming and tube bending, enabling formed components to be supplied independently or as part of a wider assembly.",
      "The capability includes tube bending for tubes up to 2.5 metres long and wire forming machinery covering material sizes from 2 to 6mm.",
    ],
    image: sourceImages.tube,
    capabilities: ["Tube bending", "Tube lengths up to 2.5 metres", "Up to 3mm tube wall thickness", "2–6mm wire capability", "Single and double-head forming", "Integrated assembly supply"],
    applications: ["Seating components", "Automotive wire forms", "Structural tube parts", "Complex formed shapes", "Welded assemblies", "Multi-process supply"],
    processes: ["Material selection", "Machine programming", "Bending or forming", "Secondary joining", "Inspection and assembly"],
    related: ["cnc-assembly", "presswork"],
    seoDescription: "Tube bending and wire forming from 2 to 6mm, including intricate formed shapes and integrated welded or complex assemblies.",
  },
];

export const supportingServices = [
  { title: "MIG / TIG / Robotic Welding", text: "Six welding disciplines supporting pressings, fabrications and assembled products.", href: "/services/cnc-assembly" },
  { title: "Complex Assemblies", text: "Managed secondary operations and assembly through dedicated contract teams.", href: "/services/cnc-assembly" },
  { title: "Product Development", text: "Early-stage engineering, prototypes and design issue identification.", href: "/about#product-development" },
  { title: "Manufacturing Capacity", text: "Two facilities equipped for short batches, volume supply and rapid response.", href: "/capacity" },
] as const;

export const getService = (slug: string) => services.find((service) => service.slug === slug);
