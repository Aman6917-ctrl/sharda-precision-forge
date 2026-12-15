import latheImage from "@/assets/lathe-machine.jpg";
import millingImage from "@/assets/milling-machine.jpg";
import drillingImage from "@/assets/drilling-machine.jpg";
import cuttingImage from "@/assets/cutting-machine.jpg";
// Photos from our own workshop
import shopLatheImage from "@/assets/shop-lathe.jpg";
import shopBandSawImage from "@/assets/shop-band-saw.jpg";

/**
 * Single source of truth for business details.
 * Update phone, address, etc. here — every page reads from this file.
 */
export const company = {
  name: "Sharda Engineering Works",
  shortName: "Sharda Engineering",
  tagline: "Engineers, Contractors & Manufacturers",
  founder: "Vasudeo Verma",
  founded: 2004,
  /** Live address of the site, no trailing slash. Used for canonical links and search data. */
  siteUrl: "https://shardaengineeringworks.store",
  phone: { display: "+91 98819 24728", tel: "+919881924728" },
  /** Second line for calls. WhatsApp stays on the main number. */
  altPhone: { display: "+91 95458 99711", tel: "+919545899711" },
  whatsapp: "919881924728",
  email: "info@shardaengineeringworks.store",
  address: {
    line1: "P-14/4, M.I.D.C.",
    city: "Nagpur",
    pin: "440028",
    state: "Maharashtra",
    country: "India",
  },
  // Google pins "P-14/4, MIDC" on a different company, so the map shows the MIDC Hingna area for now.
  // For an exact pin, replace both with the workshop's own Google Maps share link / place name.
  mapsQuery: "MIDC Hingna, Nagpur 440028, Maharashtra",
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("MIDC Hingna, Nagpur 440028, Maharashtra")}`,
  hours: [
    { days: "Mon – Sat", time: "9:00 am – 6:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;

export const yearsInBusiness = new Date().getFullYear() - company.founded;

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Machines", path: "/machines" },
  { name: "Contact", path: "/contact" },
] as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  operations: string[];
  specs: { label: string; value: string }[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "turning",
    title: "Lathe work & turning",
    summary: "Shafts, bushes, pins, flanges and threaded parts — one-offs or batches.",
    description:
      "Most of our work starts on the lathe. We turn shafts, sleeves, pulleys and threaded components from bar or forged blanks, on CNC for repeat batches and on conventional lathes for repairs and single pieces.",
    operations: [
      "CNC and conventional turning",
      "Internal and external threading",
      "Facing, boring and grooving",
      "Taper turning",
      "Knurling",
    ],
    specs: [
      { label: "Max. swing", value: "Ø 527 mm" },
      { label: "Length, manual", value: "1,500 mm" },
      { label: "Tolerance", value: "± 0.01 mm" },
    ],
    image: shopLatheImage,
  },
  {
    slug: "milling",
    title: "Milling",
    summary: "Flats, slots, pockets, keyways and profiles on a 3-axis VMC.",
    description:
      "Housings, brackets, fixture plates and die components. We program from your drawing or a sample part, and check first-off pieces before running the batch.",
    operations: [
      "3-axis CNC milling",
      "Face and surface milling",
      "Slot and keyway cutting",
      "Pocketing and profiling",
      "Gear and spline cutting (conventional)",
    ],
    specs: [
      { label: "Table", value: "800 × 500 mm" },
      { label: "Spindle", value: "12,000 rpm" },
      { label: "Positioning", value: "± 0.005 mm" },
    ],
    image: millingImage,
  },
  {
    slug: "drilling",
    title: "Drilling & boring",
    summary: "Hole patterns, deep holes, counterbores and reamed fits.",
    description:
      "From PCD hole patterns on flanges to tapped holes in heavy base plates. The radial drill handles large and awkward workpieces that will not fit on a machining centre.",
    operations: [
      "Radial and pillar drilling",
      "Deep hole drilling",
      "Counterboring and countersinking",
      "Reaming",
      "Tapping",
    ],
    specs: [
      { label: "Max. drill", value: "Ø 65 mm" },
      { label: "Arm reach", value: "2,000 mm" },
      { label: "Reamed fit", value: "H7" },
    ],
    image: drillingImage,
  },
  {
    slug: "cutting",
    title: "Cutting & fabrication",
    summary: "Bar, section and plate cut to size, then welded and assembled.",
    description:
      "We cut raw stock for our own machining and for customers who need blanks. Fabrication covers frames, stands, guards and welded assemblies, machined after welding where needed.",
    operations: [
      "Band saw cutting",
      "Plasma and gas cutting",
      "MIG, TIG and arc welding",
      "Frame and structure fabrication",
      "Post-weld machining",
    ],
    specs: [
      { label: "Saw capacity", value: "400 × 400 mm" },
      { label: "Plate (gas)", value: "up to 100 mm" },
      { label: "Materials", value: "MS, SS, Al, brass" },
    ],
    image: shopBandSawImage,
  },
];

export const otherServices = [
  "Reverse engineering from a sample part",
  "Prototype and one-off parts, made as per sample",
  "Repair and reconditioning of worn parts",
  "Surface grinding",
  "Inspection report with every batch",
  "Labour-only job work on your material",
];

export type Machine = {
  name: string;
  /** Slug of the service this machine is mainly used for. */
  service: Service["slug"];
  model: string;
  qty: number;
  image: string;
  note: string;
  specs: { label: string; value: string }[];
};

export const machines: Machine[] = [
  {
    name: "CNC turning centre",
    model: "HAAS ST-20Y",
    service: "turning",
    qty: 1,
    image: latheImage,
    note: "Live tooling and Y-axis, so turned parts with milled flats or cross holes come off in one setup.",
    specs: [
      { label: "Swing over bed", value: "527 mm" },
      { label: "Max. turning length", value: "533 mm" },
      { label: "Spindle speed", value: "4,000 rpm" },
      { label: "Chuck", value: "210 mm" },
    ],
  },
  {
    name: "Vertical machining centre",
    model: "DMG MORI DMC 650V",
    service: "milling",
    qty: 1,
    image: millingImage,
    note: "Our main machine for housings, plates and fixture work. 24-tool changer.",
    specs: [
      { label: "Table size", value: "800 × 500 mm" },
      { label: "Spindle speed", value: "12,000 rpm" },
      { label: "Tool magazine", value: "24 tools" },
      { label: "Positioning accuracy", value: "± 0.005 mm" },
    ],
  },
  {
    name: "Radial drilling machine",
    model: "HMT RM-65",
    service: "drilling",
    qty: 1,
    image: drillingImage,
    note: "For large plates and fabricated structures that need drilling and tapping.",
    specs: [
      { label: "Drilling capacity", value: "65 mm" },
      { label: "Arm radius", value: "2,000 mm" },
      { label: "Spindle speed", value: "25 – 2,000 rpm" },
      { label: "Motor", value: "5.5 kW" },
    ],
  },
  {
    name: "Bandsaw",
    model: "AMADA HA-400",
    service: "cutting",
    qty: 1,
    image: cuttingImage,
    note: "Cuts bar and section stock to length with minimal kerf loss.",
    specs: [
      { label: "Cutting capacity", value: "400 × 400 mm" },
      { label: "Blade speed", value: "20 – 85 m/min" },
      { label: "Blade size", value: "4115 × 34 mm" },
      { label: "Motor", value: "3.7 kW" },
    ],
  },
];

export const otherEquipment = [
  { name: "Conventional lathes", qty: 4 },
  { name: "Surface grinder", qty: 1 },
  { name: "Pillar drills", qty: 2 },
  { name: "Hydraulic press", qty: 1 },
  { name: "Power hacksaw", qty: 1 },
  { name: "MIG welding sets", qty: 2 },
  { name: "TIG welding set", qty: 1 },
  { name: "Arc welding sets", qty: 2 },
];

export const inspectionTools = [
  "Vernier and digital calipers (up to 600 mm)",
  "Outside and inside micrometers",
  "Dial and bore gauges",
  "Thread plug and ring gauges",
  "Height gauge and surface plate",
];

export const industries = [
  {
    name: "Manufacturing plants",
    detail: "Spare parts, fixtures and replacement components for production lines.",
  },
  {
    name: "Automobile workshops",
    detail: "Shafts, bushes, pulleys and reconditioning of worn parts.",
  },
  {
    name: "Construction companies",
    detail: "Pins, brackets, base plates and fabricated structures for site equipment.",
  },
];

export const process = [
  {
    title: "Send the drawing",
    detail: "A PDF, a photo of a sketch, or the old part itself. WhatsApp is fine.",
  },
  {
    title: "Get a quote",
    detail: "Labour-only if you supply the material, or with material. Price and delivery date in writing.",
  },
  {
    title: "We machine and inspect",
    detail: "First piece is checked against your drawing before the batch runs.",
  },
  {
    title: "Delivery",
    detail: "Parts go out with a delivery memo and bill. Collect from MIDC or we arrange delivery in Nagpur.",
  },
];

export const getService = (slug: string | null | undefined) => services.find((s) => s.slug === slug);

export const whatsappLink = (text?: string) =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
