import type { LucideIcon } from "lucide-react"
import {
  BadgeIndianRupee,
  Clock,
  Fish,
  FishSymbol,
  MapPin,
  MessageCircle,
  PackageCheck,
  Scale,
  Scissors,
  Shell,
  Shrimp,
  Ship,
  Truck,
} from "lucide-react"

/*
 * Home page content. Copy, prices, links and media paths live here so they can be
 * edited without touching layout code. Business details, prices, terms and reviews
 * come from the Jal Matsya digital card (mywebside.in/Jal-Matsya-2).
 *
 * Media: photos live in apps/web/public/images/. To change one, overwrite the file
 * (same name) or point the `image` field at a new file.
 */

export type Tone = "teal" | "aqua" | "sand" | "coral" | "leaf" | "slate"

export const site = {
  name: "Jal Matsya",
  tagline: "Fresh fish at your doorstep",
  motto: "Fresh catch · Honest weight · Trusted quality",
  founder: "Vaibhav Ramchandra Shelar",
  phone: "+91 98332 08788",
  phoneHref: "tel:+919833208788",
  /** WhatsApp number for enquiries: country code + number, digits only. */
  whatsappNumber: "919833208788",
  email: "vaibhavshelar2026@gmail.com",
  area: "Majiwada, Thane",
  postalCode: "400601",
  serviceArea: "Thane",
  /** Home delivery schedule. Used across the site, structured data and /llms.txt. */
  delivery: { days: "Wednesday to Sunday", daysShort: "Wed–Sun", hours: "8 am – 12 pm" },
  /** Google Business Profile / Maps listing (the share link people open). */
  mapsUrl: "https://maps.app.goo.gl/EpszVmsgDSwuNcth9",
  /** The same listing by its permanent Maps CID, for structured data. */
  mapsCidUrl: "https://www.google.com/maps?cid=11945844888906166009",
  geo: { latitude: 19.2136849, longitude: 72.9903342 },
  upi: { app: "Google Pay", number: "98332 08788", name: "Vaibhav Shelar" },
}

export const announcement = `Fresh fish delivered in Thane, ${site.delivery.daysShort} · Order a day in advance on WhatsApp`

export const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Jal-Matsya-A-Fresh-Fish-on-your-door-step-in-Thane/61588012957677/",
  },
  { label: "Instagram", href: "https://www.instagram.com/jalmatsya18" },
  { label: "YouTube", href: "https://www.youtube.com/@vaibhavshelar2026" },
]

/** Prices are per kilogram, calculated on gross weight (see `terms`). */
export const priceUnit = "per kg"

export type Category = {
  /** Also the page URL: /<slug>/ */
  slug: string
  name: string
  blurb: string
  icon: LucideIcon
  tone: Tone
  image?: string
  /** Search-result title for the category page, ≤ 47 characters (" · Jal Matsya" is appended). */
  seoTitle: string
  /** Meta description for the category page (~150 characters). */
  description: string
  /** Opening paragraph on the category page. */
  intro: string
}

export const categories: Category[] = [
  {
    slug: "pomfret",
    image: "/images/pomfret-crate.jpg",
    name: "Pomfret",
    blurb: "White, Khapari, Halwa",
    icon: Fish,
    tone: "teal",
    seoTitle: "Fresh Pomfret, Khapari & Halwa in Thane",
    description:
      "Buy fresh white pomfret, Khapari pomfret and Halwa (black pomfret) in Thane, jumbo to small. Cleaned and cut your way, delivered Wed–Sun, 8 am – 12 pm.",
    intro:
      "White pomfret, Khapari pomfret and Halwa (black pomfret), from jumbo to small sizes. Tell us how you cook it — whole for tandoor, scored for tawa fry, or in curry pieces — and we'll clean and cut it before it reaches your door.",
  },
  {
    slug: "sea-fish",
    image: "/images/surmai-on-ice.jpg",
    name: "Sea Fish",
    blurb: "Surmai, Rawas, Bangda, Bombil",
    icon: FishSymbol,
    tone: "aqua",
    seoTitle: "Fresh Surmai, Rawas & Bangda in Thane",
    description:
      "Order fresh sea fish in Thane: Surmai (king fish), Rawas, Jitada, Bangda, Bombil, Karli, Mushi and Mandeli. Cleaned, cut and delivered to your doorstep.",
    intro:
      "Surmai (king fish), Rawas (Indian salmon), Jitada, Bangda (mackerel), Bombil (Bombay duck), Karli, Mushi and Mandeli — picked from the day's catch. Slices, curry cut or whole, cleaned the way you like (Mandeli is sold without cleaning).",
  },
  {
    slug: "prawns",
    image: "/images/prawns-in-hand.jpg",
    name: "Prawns",
    blurb: "Red tiger, white, Vannamei, Ola Jawala",
    icon: Shrimp,
    tone: "coral",
    seoTitle: "Fresh Red Tiger & White Prawns in Thane",
    description:
      "Buy fresh red tiger, white and Vannamei prawns and Ola Jawala (baby shrimp) in Thane. Large, medium and small sizes, delivered to your door Wed–Sun.",
    intro:
      "Red tiger and white farmed prawns in large (25–30 per kg) and medium (35–45 per kg) sizes, small Vannamei prawns (50–70 per kg) and fresh Ola Jawala (baby shrimp). Prawns are weighed before cleaning; small Vannamei prawns are sold without cleaning.",
  },
  {
    slug: "crabs-squid",
    image: "/images/mud-crabs-crate.jpg",
    name: "Crabs, Squid & Clams",
    blurb: "Mud crabs, Mahakul, clams",
    icon: Shell,
    tone: "sand",
    seoTitle: "Fresh Mud Crabs, Squid & Clams in Thane",
    description:
      "Order fresh mud crabs (Chimbori), Mahakul (squid) and clams (Tisrya, Khoba) in Thane. Delivered to your door Wed–Sun, 8 am – 12 pm.",
    intro:
      "Fresh mud crabs (Chimbori) graded by size: large (4–6), medium (5–7) and small (6–9 pieces per kg). Plus Mahakul (squid) and clams (Tisrya, Khoba). Crabs and clams are sold whole, without cleaning.",
  },
]

export const navLinks = [
  { label: "Home", href: "/" },
  ...categories.map((c) => ({ label: c.name, href: `/${c.slug}/` })),
  { label: "How to order", href: "/how-to-order/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
]

export type Slide = {
  eyebrow: string
  title: string
  body: string
  cta: { label: string; message: string }
  tone: Tone
  icon: LucideIcon
  image?: string
}

export const slides: Slide[] = [
  {
    eyebrow: "Fresh fish at your doorstep",
    title: "The day's freshest catch, delivered in Thane",
    image: "/images/hero-boat.jpg",
    body: `Surmai, pomfret, prawns and more — handpicked, cleaned and cut the way you like, and delivered to your door ${site.delivery.daysShort}, ${site.delivery.hours}.`,
    cta: {
      label: "Enquire now",
      message: "Hi Jal Matsya, what fresh fish is available for tomorrow's delivery?",
    },
    tone: "teal",
    icon: Ship,
  },
  {
    eyebrow: "Prawns",
    // Keep in sync with the cheapest prawns in `products` below.
    title: "Red tiger and white prawns from ₹500 a kg",
    image: "/images/hero-prawns.jpg",
    body: "Large, medium and small sizes. Prawns are weighed before cleaning.",
    cta: {
      label: "Enquire about prawns",
      message: "Hi Jal Matsya, I'd like to order prawns. Which sizes are available for tomorrow?",
    },
    tone: "coral",
    icon: Shrimp,
  },
  {
    eyebrow: "Cleaned, cut & marinated",
    title: "Cut your way, marinated in our house masalas",
    image: "/images/hero-cut.jpg",
    body: "Curry cut, slices or whole — tell us how you cook it and we'll clean, cut and marinate it for you.",
    cta: {
      label: "Ask about marination",
      message:
        "Hi Jal Matsya, I'd like my fish cleaned, cut and marinated. Which masalas do you offer?",
    },
    tone: "sand",
    icon: Scissors,
  },
]

/** Three smaller promo tiles under the hero. */
export const promos = [
  {
    title: "Pomfret, cut your way",
    image: "/images/promo-pomfret.jpg",
    note: "Whole, scored or in pieces",
    message: "Hi Jal Matsya, I'd like pomfret. Can you clean and cut it for me?",
    tone: "aqua" as Tone,
    icon: Fish,
  },
  {
    title: "Halwa (black pomfret)",
    image: "/images/promo-halwa.jpg",
    note: "Large, medium and small sizes",
    message: "Hi Jal Matsya, is Halwa (black pomfret) available for tomorrow?",
    tone: "sand" as Tone,
    icon: Fish,
  },
  {
    title: "Packed fresh, sealed safe",
    image: "/images/promo-pack.jpg",
    note: "Hygienic Jal Matsya containers",
    message: "Hi Jal Matsya, I'd like to place an order for home delivery.",
    tone: "leaf" as Tone,
    icon: PackageCheck,
  },
]

export const features: { icon: LucideIcon; title: string; note: string }[] = [
  {
    icon: Truck,
    title: "Home delivery",
    note: `${site.delivery.daysShort}, ${site.delivery.hours}`,
  },
  { icon: Scale, title: "Honest weight", note: "Priced on gross weight" },
  { icon: MessageCircle, title: "Order on WhatsApp", note: "Confirmed a day in advance" },
  { icon: BadgeIndianRupee, title: "Easy payment", note: "Google Pay or QR code" },
]

export type Product = {
  id: string
  name: string
  category: string
  /** Size (and pieces per kg) shown under the name, e.g. "Large · 2–3 pcs per kg" */
  pack: string
  /** Price per kg, from the latest rate list */
  price: number
  /** Optional regular price per kg, shown struck through with a "-X%" badge */
  mrp?: number
  /** Short handling note shown on the card, e.g. "Sold without cleaning" */
  note?: string
  rating?: number
  soldOut?: boolean
  tone: Tone
  image?: string
}

/*
 * Stock photo (no photo of our own yet): "Clams sold in supermarkets" by Fumikas Sagisavas,
 * CC0 / public domain, https://commons.wikimedia.org/wiki/File:Clams_sold_in_supermarkets.jpg
 * Resized, metadata stripped. Replace with our own photo when available.
 */
const CLAMS_IMAGE = "/images/clams.jpg"

export const products: Product[] = [
  // Pomfret
  {
    id: "pomfret-jumbo",
    name: "Pomfret",
    pack: "Jumbo · 1 pc per kg",
    price: 2200,
    category: "pomfret",
    tone: "teal",
    image: "/images/pomfret-on-board.jpg",
  },
  {
    id: "pomfret-large",
    name: "Pomfret",
    pack: "Large · 2–3 pcs per kg",
    price: 1800,
    category: "pomfret",
    tone: "teal",
    image: "/images/pomfret-single.webp",
  },
  {
    id: "pomfret-medium",
    name: "Pomfret",
    pack: "Medium · 3–4 pcs per kg",
    price: 1400,
    category: "pomfret",
    tone: "teal",
    image: "/images/pomfret-ice-box.jpg",
  },
  {
    id: "pomfret-small",
    name: "Pomfret",
    pack: "Small · 5–6 pcs per kg",
    price: 1200,
    category: "pomfret",
    tone: "teal",
    image: "/images/pomfret-crate.jpg",
  },
  {
    id: "khapari-jumbo",
    name: "Khapari Pomfret",
    pack: "Jumbo · 1 pc per kg",
    price: 2200,
    category: "pomfret",
    tone: "slate",
    image: "/images/khapari-single.jpg",
  },
  {
    id: "khapari-large",
    name: "Khapari Pomfret",
    pack: "Large · 2–3 pcs per kg",
    price: 1800,
    category: "pomfret",
    tone: "slate",
    image: "/images/khapari-pair.webp",
  },
  {
    id: "khapari-medium",
    name: "Khapari Pomfret",
    pack: "Medium · 3–4 pcs per kg",
    price: 1400,
    category: "pomfret",
    tone: "slate",
    image: "/images/khapari-box.jpg",
  },
  {
    id: "khapari-small",
    name: "Khapari Pomfret",
    pack: "Small · 5–6 pcs per kg",
    price: 1200,
    category: "pomfret",
    tone: "slate",
    image: "/images/khapari-box-many.jpg",
  },
  {
    id: "halwa-large",
    name: "Halwa (Black Pomfret)",
    pack: "Large size",
    price: 1500,
    category: "pomfret",
    tone: "slate",
    image: "/images/halwa-ice-box.jpg",
  },
  {
    id: "halwa-medium",
    name: "Halwa (Black Pomfret)",
    pack: "Medium size",
    price: 1100,
    category: "pomfret",
    tone: "slate",
    image: "/images/halwa-board.jpg",
  },
  {
    id: "halwa-small",
    name: "Halwa (Black Pomfret)",
    pack: "Small size",
    price: 900,
    category: "pomfret",
    tone: "slate",
    image: "/images/halwa-board.jpg",
  },
  // Sea fish
  {
    id: "surmai-large",
    name: "Surmai (King Fish)",
    pack: "Large size",
    price: 1500,
    category: "sea-fish",
    tone: "aqua",
    image: "/images/surmai-basket.jpg",
  },
  {
    id: "surmai-medium",
    name: "Surmai (King Fish)",
    pack: "Medium size",
    price: 1100,
    category: "sea-fish",
    tone: "aqua",
    image: "/images/surmai-basket.jpg",
  },
  {
    id: "surmai-small",
    name: "Surmai (King Fish)",
    pack: "Small size",
    price: 900,
    category: "sea-fish",
    tone: "aqua",
    image: "/images/surmai-on-ice.jpg",
  },
  {
    id: "rawas-large",
    name: "Rawas (Indian Salmon)",
    pack: "Large size",
    price: 1500,
    category: "sea-fish",
    tone: "coral",
    image: "/images/rawas-banana-leaf.jpg",
  },
  {
    id: "rawas-medium",
    name: "Rawas (Indian Salmon)",
    pack: "Medium size",
    price: 1100,
    category: "sea-fish",
    tone: "coral",
    image: "/images/rawas-banana-leaf.jpg",
  },
  {
    id: "rawas-small",
    name: "Rawas (Indian Salmon)",
    pack: "Small size",
    price: 900,
    category: "sea-fish",
    tone: "coral",
    image: "/images/rawas-row.jpg",
  },
  {
    id: "jitada",
    name: "Jitada / Seabass (Chanak, Betki)",
    pack: "Medium size",
    price: 850,
    category: "sea-fish",
    tone: "slate",
    image: "/images/jitada.jpg",
  },
  {
    id: "bangda-medium",
    name: "Bangda (Mackerel)",
    pack: "Medium size",
    price: 550,
    category: "sea-fish",
    tone: "aqua",
    image: "/images/bangda-tub.jpg",
  },
  {
    id: "bangda-small",
    name: "Bangda (Mackerel)",
    pack: "Small size",
    price: 500,
    category: "sea-fish",
    tone: "aqua",
    image: "/images/bangda-basket.jpg",
  },
  {
    id: "bombil-large",
    name: "Bombil (Bombay Duck)",
    pack: "Large size",
    price: 550,
    category: "sea-fish",
    tone: "sand",
    image: "/images/bombil-cleaned.jpg",
  },
  {
    id: "bombil-mixed",
    name: "Bombil (Bombay Duck)",
    pack: "Medium & small mix",
    price: 500,
    category: "sea-fish",
    tone: "sand",
    image: "/images/bombil-crate.jpg",
  },
  {
    id: "karli",
    name: "Karli (Silver Barfish)",
    pack: "Regular size",
    price: 600,
    category: "sea-fish",
    tone: "slate",
    image: "/images/karli.jpg",
  },
  {
    id: "mushi",
    name: "Mushi (Baby Shark)",
    pack: "Regular size",
    price: 600,
    category: "sea-fish",
    tone: "slate",
    image: "/images/mushi.jpg",
  },
  {
    id: "mandeli",
    name: "Mandeli (Golden Anchovy)",
    pack: "Regular size",
    price: 400,
    category: "sea-fish",
    tone: "sand",
    image: "/images/mandeli.jpg",
    note: "Sold without cleaning",
  },
  // Prawns
  {
    id: "red-tiger-large",
    name: "Red Tiger Prawns",
    pack: "Large · 25–30 pcs per kg",
    price: 700,
    category: "prawns",
    tone: "coral",
    image: "/images/prawns-in-hand.jpg",
  },
  {
    id: "red-tiger-medium",
    name: "Red Tiger Prawns",
    pack: "Medium · 35–45 pcs per kg",
    price: 600,
    category: "prawns",
    tone: "coral",
    image: "/images/tiger-prawns-crate.jpg",
  },
  {
    id: "red-tiger-small",
    name: "Red Tiger Vannamei Prawns",
    pack: "Small · 50–70 pcs per kg",
    price: 500,
    category: "prawns",
    tone: "coral",
    image: "/images/vannamei-prawns-crate.jpg",
    note: "Sold without cleaning",
  },
  {
    id: "white-prawns-large",
    name: "White Farmed Prawns",
    pack: "Large · 25–30 pcs per kg",
    price: 700,
    category: "prawns",
    tone: "sand",
    image: "/images/white-prawns-crate.jpg",
  },
  {
    id: "white-prawns-medium",
    name: "White Farmed Prawns",
    pack: "Medium · 35–45 pcs per kg",
    price: 600,
    category: "prawns",
    tone: "sand",
    image: "/images/white-prawns-crate.jpg",
  },
  {
    id: "white-prawns-small",
    name: "White Vannamei Prawns",
    pack: "Small · 50–70 pcs per kg",
    price: 500,
    category: "prawns",
    tone: "sand",
    image: "/images/vannamei-prawns-crate.jpg",
    note: "Sold without cleaning",
  },
  {
    id: "ola-jawala",
    name: "Ola Jawala (Fresh Baby Shrimp)",
    pack: "Medium & small mix",
    price: 400,
    category: "prawns",
    tone: "coral",
    image: "/images/ola-jawala.jpg",
  },
  // Crabs, squid & clams
  {
    id: "mud-crab-4-6",
    name: "Mud Crabs (Chimbori)",
    pack: "Large · 4–6 pcs per kg",
    price: 1500,
    category: "crabs-squid",
    tone: "sand",
    image: "/images/mud-crabs-crate.jpg",
    note: "Sold without cleaning",
  },
  {
    id: "mud-crab-5-7",
    name: "Mud Crabs (Chimbori)",
    pack: "Medium · 5–7 pcs per kg",
    price: 1100,
    category: "crabs-squid",
    tone: "sand",
    image: "/images/mud-crabs-crate.jpg",
    note: "Sold without cleaning",
  },
  {
    id: "mud-crab-6-9",
    name: "Mud Crabs (Chimbori)",
    pack: "Small · 6–9 pcs per kg",
    price: 900,
    category: "crabs-squid",
    tone: "sand",
    image: "/images/mud-crabs-tub.jpg",
    note: "Sold without cleaning",
  },
  {
    id: "mahakul",
    name: "Mahakul (Squid)",
    pack: "Regular size",
    price: 600,
    category: "crabs-squid",
    tone: "slate",
    image: "/images/mahakul.jpg",
  },
  {
    id: "clams-large",
    name: "Clams (Tisrya, Khoba)",
    pack: "Large size",
    price: 450,
    category: "crabs-squid",
    tone: "sand",
    image: CLAMS_IMAGE,
    note: "Sold without cleaning",
  },
  {
    id: "clams-mixed",
    name: "Clams (Tisrya, Khoba)",
    pack: "Medium & small mix",
    price: 350,
    category: "crabs-squid",
    tone: "sand",
    image: CLAMS_IMAGE,
    note: "Sold without cleaning",
  },
]

export const bestSellerIds = [
  "surmai-large",
  "pomfret-medium",
  "red-tiger-large",
  "rawas-medium",
  "bangda-medium",
  "halwa-medium",
  "bombil-large",
  "mud-crab-5-7",
]

export const about = {
  eyebrow: "About Jal Matsya",
  title: "Freshness, quality and trust",
  image: "/images/about.jpg",
  body: [
    "Jal Matsya set sail on 9 January 2026, born from a passion for freshness. Founded by Vaibhav Shelar, it is built on a simple promise: freshness, quality and trust.",
    "We carefully select the best catch — Surmai, Pomfret, Prawns and more — so every order brings the authentic taste of the ocean home. From the bustling fish market to your doorstep, every fish is handled with care, and we keep buying seafood easy, hygienic and honestly priced.",
  ],
  points: [
    { icon: Truck, label: "Doorstep delivery in Thane" },
    { icon: Scissors, label: "Cleaned & cut to order" },
    { icon: Scale, label: "Honest weight & pricing" },
    { icon: MessageCircle, label: "Easy WhatsApp ordering" },
  ],
}

export const whyUs = {
  eyebrow: "Why choose us",
  title: "Fresh catch, honest weight, trusted quality",
  items: [
    {
      title: "Handpicked catch",
      image: "/images/why-market.jpg",
      body: "We pick the best of the day's catch at the market, subject to what's fresh.",
      icon: Fish,
      tone: "teal" as Tone,
    },
    {
      title: "Cleaned & cut your way",
      image: "/images/why-cut.jpg",
      body: "Whole, scored, slices or curry cut — prepared exactly how you cook it.",
      icon: Scissors,
      tone: "aqua" as Tone,
    },
    {
      title: "Hygienic packing",
      image: "/images/why-pack.jpg",
      body: "Packed in sealed Jal Matsya containers, ready for your fridge.",
      icon: PackageCheck,
      tone: "sand" as Tone,
    },
    {
      title: "Honest weight",
      image: "/images/why-price.jpg",
      body: "Clear per-kg prices on gross weight, confirmed with you before delivery.",
      icon: Scale,
      tone: "leaf" as Tone,
    },
  ],
}

export const stats = [
  { value: "30+", label: "Fish & seafood options" },
  { value: site.delivery.daysShort, label: `Morning delivery, ${site.delivery.hours}` },
  { value: "₹400", label: "Minimum order" },
  { value: "2026", label: "Serving Thane since" },
]

export const process = {
  eyebrow: "How to order",
  title: "Order fresh fish in four easy steps",
  steps: [
    {
      title: "Message us on WhatsApp",
      body: "Tell us the fish, size and quantity (minimum 1 kg per fish).",
      icon: MessageCircle,
    },
    {
      title: "We confirm your order",
      body: "Orders are confirmed a day in advance, based on the fresh catch available.",
      icon: Clock,
    },
    {
      title: "Cleaned, cut & packed",
      body: "Prepared the way you like and sealed in a hygienic container.",
      icon: PackageCheck,
    },
    {
      title: "Delivered to your door",
      body: `Home delivery across Thane, ${site.delivery.days}, ${site.delivery.hours}. Pay by Google Pay or QR.`,
      icon: Truck,
    },
  ],
}

/** Ordering terms, from the Jal Matsya terms & conditions card. */
export const terms = [
  {
    title: "Orders",
    icon: MessageCircle,
    items: [
      "Minimum quantity: 1 kg for each fish.",
      "Minimum order value: ₹400 (Thane only).",
      "Orders are confirmed one day in advance.",
      "All orders are subject to the availability of fresh catch in the market.",
    ],
  },
  {
    title: "Weight & pricing",
    icon: Scale,
    items: [
      "Prices are per kg, calculated on gross weight.",
      "Additional charges apply if the final weight increases.",
      "Prawns are weighed before cleaning.",
    ],
  },
  {
    title: "Cancellations",
    icon: Clock,
    items: [
      "If a fish is unavailable, we may cancel that item and let you know.",
      "Please tell us about any cancellation one day in advance, before 10:00 pm.",
    ],
  },
  {
    title: "Payment & delivery",
    icon: MapPin,
    items: [
      "Pay via Google Pay, or scan the QR code sticker on our container.",
      "Delivery is available only within the Thane area.",
      `Home delivery: ${site.delivery.days}, ${site.delivery.hours}.`,
    ],
  },
]

/**
 * Frequently asked questions, answered only from the facts above (terms, process, site).
 * Shown on /how-to-order/ (as FAQPage structured data too) and in /llms.txt.
 */
export const faqs: { question: string; answer: string }[] = [
  {
    question: "Where do you deliver?",
    answer: `We deliver only within the ${site.serviceArea} area, to your doorstep.`,
  },
  {
    question: "Which days and times do you deliver?",
    answer: `We deliver ${site.delivery.days}, between ${site.delivery.hours}. There are no deliveries on Monday or Tuesday.`,
  },
  {
    question: "How do I place an order?",
    answer: `Message us on WhatsApp at ${site.phone} with the fish, size and quantity you want. Orders are confirmed one day in advance, based on the fresh catch available in the market.`,
  },
  {
    question: "Is there a minimum order?",
    answer: "Yes. The minimum quantity is 1 kg for each fish, and the minimum order value is ₹400.",
  },
  {
    question: "How are prices calculated?",
    answer:
      "Prices are per kg, calculated on gross weight. Additional charges apply if the final weight increases. Prawns are weighed before cleaning.",
  },
  {
    question: "Can you clean, cut and marinate the fish?",
    answer:
      "Yes. Tell us how you cook it — whole, scored, slices or curry cut — and we'll clean and cut it for you. We can also marinate it in our house masalas. Small Vannamei prawns, Mandeli, mud crabs and clams are sold without cleaning.",
  },
  {
    question: "How do I pay?",
    answer: `Pay via ${site.upi.app} to ${site.upi.number} (${site.upi.name}), or scan the QR code sticker on our container.`,
  },
  {
    question: "Can I cancel my order?",
    answer:
      "Yes — please tell us about any cancellation one day in advance, before 10:00 pm. If a fish is unavailable in the market, we may cancel that item and let you know.",
  },
]

/** Customer feedback from the Jal Matsya digital card. */
export const testimonials = {
  eyebrow: "Feedback",
  title: "What our customers say",
  items: [
    {
      name: "Prajakta Desai",
      quote:
        "Ghari mase saglyana khup avadale, quality & taste donhi chhan hoti. Ashich service theva aani aata Mumbai pan start kara!",
    },
    { name: "Pratibha", quote: "Fish are very fresh & most important delivered on time." },
    {
      name: "Rupali",
      quote: "Fish was fresh, delivered on time & quality & taste, no words… Thanks.",
    },
    { name: "Priyanka", quote: "It was fresh, we enjoyed it. Thanks." },
    { name: "Bharti", quote: "Fresh food, very tasty." },
  ],
}

export type Video = {
  /** YouTube video id */
  id: string
  /** Short title based on the YouTube title (several are identical there), used for
   *  accessibility labels and structured data. */
  title: string
  /** ISO 8601 upload date from YouTube (required for VideoObject structured data). */
  uploadDate: string
  /** ISO 8601 duration */
  duration: string
}

/** YouTube videos from the Jal Matsya channel. */
export const videos: {
  eyebrow: string
  title: string
  channelHref: string
  items: Video[]
} = {
  eyebrow: "Videos",
  title: "Watch Jal Matsya at work",
  channelHref: "https://www.youtube.com/@vaibhavshelar2026",
  items: [
    {
      id: "25kcftft4Nc",
      title: "We deliver fresh, clean & high quality fish in Thane",
      uploadDate: "2026-05-06T22:44:03-07:00",
      duration: "PT15S",
    },
    {
      id: "6PizMTzlJ0M",
      title: "We sell fresh fish online in Thane",
      uploadDate: "2026-05-30T08:52:03-07:00",
      duration: "PT15S",
    },
    {
      id: "Q3iWVQLw5wI",
      title: "Order fresh fish online in Thane — call or WhatsApp",
      uploadDate: "2026-05-27T05:07:30-07:00",
      duration: "PT15S",
    },
    {
      id: "sIfo8zRQH9s",
      title: "Fresh, cleaned fish delivered to your door in Thane",
      uploadDate: "2026-05-06T19:59:30-07:00",
      duration: "PT15S",
    },
    {
      id: "wxKy1jEuQT0",
      title: "High quality fresh fish delivery in Thane",
      uploadDate: "2026-05-06T22:55:51-07:00",
      duration: "PT15S",
    },
  ],
}

export const follow = {
  title: "Follow, join & stay updated",
  body: "See the day's catch, cutting videos and offers on our social pages.",
}

export const footer = {
  blurb:
    "Fresh fish and seafood delivered to your doorstep in Thane — handpicked, cleaned and cut your way.",
  links: [
    { label: "About us", href: "/about/" },
    { label: "How to order", href: "/how-to-order/" },
    { label: "Terms & conditions", href: "/how-to-order/#terms" },
    { label: "Videos", href: "/#videos" },
    { label: "Contact", href: "/contact/" },
  ],
}

export function productsIn(category: string) {
  return products.filter((p) => p.category === category)
}

export function productById(id: string) {
  return products.find((p) => p.id === id)
}
