import easyScribeLogo from "@/assets/client-easy-scribe.webp";
import crimeSpotsLogo from "@/assets/product-crimespots-logo.webp";
import inkquboLogo from "@/assets/client-inkqubo.webp";
import { TESTIMONIALS } from "@/data/testimonials";
import { CRIMESPOTS_VIDEO } from "@/lib/media";

/*
 * Case studies, in a consulting-style structure: what was needed → how we helped → the positive change →
 * engagement overview → the solution → benefits → making a difference → related work.
 *
 * FACTS ONLY. Every statement must come from the client, the live product or Sibrix. Never invent features,
 * technology, timelines or figures. Leave optional fields out until they are confirmed.
 *
 * INKQUBO: in development, no public link yet. Facts come from the client's brief and the build in progress.
 * Add `link` when it launches, and results only once there are real ones.
 *
 * EASY SCRIBE, TO CONFIRM WITH SIBRIX: what the platform does (main features), the technology used, when it went live,
 * any measurable results (time saved, turnaround, volume), and a screenshot that Easy Chats is happy to publish.
 */
export interface CaseStudy {
  slug: string;
  name: string;
  client: string;
  logo: string;
  logoAlt: string;
  /** Tile behind the logo so it reads correctly (light logos need dark tiles and vice versa). */
  logoTile: string;
  headline: string;
  subline: string;
  needed: string[];
  helped: string[];
  change: string[];
  overview: string[];
  solution: string[];
  tech?: string[];
  video?: typeof CRIMESPOTS_VIDEO;
  benefits: string[];
  difference: { quote?: string; attribution?: string; text?: string };
  link?: { href: string; label: string };
  related: string[];
}

const easyScribeQuote = TESTIMONIALS[0];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "easy-scribe",
    name: "Easy Scribe",
    client: "Easy Chats Projects (Pty) Ltd",
    logo: easyScribeLogo,
    logoAlt: "Easy Scribe by Easy Chats",
    logoTile: "bg-paper",
    headline: "Streamlining transcript production for Easy Chats",
    subline: "A platform co-created with Easy Chats around the challenges its team faced every day.",
    needed: [
      "Easy Chats needed to reduce time-consuming transcript editing, coordinate its team more effectively and produce consistent, client-ready documents.",
    ],
    helped: [
      "Sibrix worked closely with Easy Chats to identify the bottlenecks, co-create Easy Scribe around them, then design and build the platform the team now uses every day.",
    ],
    change: [
      "A streamlined workflow",
      "Improved visibility of job progress",
      "Reduced repetitive administration",
      "A more productive way of working",
      "Better cost management",
      "Stronger capacity to deliver profitable projects",
    ],
    overview: [
      "Easy Chats produces transcripts and client documents. Editing transcripts was time-consuming, and coordinating the team's work took considerable effort.",
      "At the same time, every document delivered to a client needed to be consistent and client-ready.",
    ],
    solution: [
      "Sibrix started from the challenges the Easy Chats team described (transcript editing, team coordination and document consistency) and conceptualised Easy Scribe around them.",
      "Easy Scribe gives the team one platform with clear visibility of job progress, and reduces the repetitive administration around each job.",
    ],
    benefits: [
      "Easy Scribe has changed how the Easy Chats team works day to day: work moves through a streamlined process, progress on every job is visible, and repetitive administration has been reduced.",
      "For the business, the value is tangible: working more productively, managing costs better and having the capacity to deliver more profitable projects.",
    ],
    difference: { quote: easyScribeQuote.quote, attribution: easyScribeQuote.attribution },
    related: ["crimespots", "inkqubo"],
  },
  {
    slug: "crimespots",
    name: "CrimeSpots",
    client: "Sibrix product",
    logo: crimeSpotsLogo,
    logoAlt: "CrimeSpots",
    logoTile: "bg-[#0d0e12]",
    headline: "Turning scattered crime news into live, verified intelligence",
    subline: "Real-time, AI-powered crime intelligence for Cape Town, designed, built and run by Sibrix.",
    needed: [
      "Crime news in Cape Town is spread across news sites and community groups. Residents had no single, reliable view of what was happening near them, how serious it was, or whether an area was getting better or worse.",
    ],
    helped: [
      "Sibrix designed, built and runs CrimeSpots: an AI pipeline that reads public news reports, turns them into structured incidents and shows them on a live map with area rankings and alerts.",
    ],
    change: [
      "Verified incidents on a live map of Cape Town",
      "Severity coding and confidence scores on every incident",
      "Area rankings, updated hourly",
      "Plain-English questions through Ask Intel",
      "Neighbourhood alerts and community reporting",
      "Installable on phones as a progressive web app",
    ],
    overview: [
      "Information about crime in Cape Town reaches people in fragments: a news article here, a community group message there. None of it is in one place, and none of it shows the bigger picture of an area over time.",
      "The aim was to make that information usable: one live view of what is happening, how serious it is and where, without anyone having to collect and type it in by hand.",
    ],
    solution: [
      "Public news feeds are monitored continuously. AI reads each report, extracts what happened, where and how serious it is, and scores its confidence.",
      "Incidents land on the live map, the feed and the area rankings, ready to filter by time and crime type. Police advisories and community groups are on the roadmap as further sources.",
    ],
    tech: ["Next.js", "Supabase", "MapLibre", "AI extraction", "Progressive web app"],
    video: CRIMESPOTS_VIDEO,
    benefits: [
      "Residents get one place to see what is happening across the city, with each incident placed on the map and rated for severity.",
      "Because collection and extraction are automated, the map stays current without manual data entry. It is the same principle Sibrix applies for clients: automate the manual steps, and the impact is enduring.",
    ],
    difference: {
      text: "CrimeSpots is live today. Open it to see incidents across Cape Town on the map in real time.",
    },
    link: { href: "https://crimespots.vercel.app/", label: "Visit CrimeSpots" },
    related: ["easy-scribe", "inkqubo"],
  },
  {
    slug: "inkqubo",
    name: "iNkqubo Consulting",
    client: "iNkqubo Consultancy",
    logo: inkquboLogo,
    logoAlt: "iNkqubo",
    logoTile: "bg-paper",
    headline: "A digital home for women in business",
    subline: "A members platform for iNkqubo Consultancy, connecting South African businesswomen with knowledge, guidance and each other. In development with Sibrix.",
    needed: [
      "iNkqubo Consultancy wanted one central place where women in business could find consulting help: book time with experts, ask business questions and learn, instead of searching for support on their own.",
    ],
    helped: [
      "Sibrix ran the discovery with iNkqubo, turned a long first conversation into a clear set of requirements, and recommended a website alongside the app so members can reach it from any device. Sibrix is now designing and building the platform.",
    ],
    change: [
      "One home for business knowledge and expert guidance",
      "A clear path through operations, marketing and finance",
      "People to ask along the way",
      "A network of women entrepreneurs",
      "Members-only access, opened once membership is approved",
    ],
    overview: [
      "iNkqubo exists to widen entrepreneurial opportunity for women in South Africa. It serves aspiring businesswomen, start-up founders and established owners, with particular attention to women's initiatives in townships.",
      "Business problems are hard to solve alone, and access to advice and opportunity is uneven. The platform needed to bring education, consultation, collaboration and networking together in one place.",
    ],
    solution: [
      "Visitors can learn about iNkqubo and apply to become members. Membership is approved before the members area opens, so the community stays trusted.",
      "Inside, members get structured guidance across operations, marketing and finance, with access to experts and to each other.",
    ],
    benefits: [
      "For members, it means not having to figure out a business alone: knowledge, guidance and a network in one trusted space.",
      "For iNkqubo, it means one platform to run its community and consulting, instead of scattered messages and spreadsheets.",
    ],
    difference: {
      text: "iNkqubo is in development and not public yet. The link to the live platform will be added here when it launches.",
    },
    related: ["easy-scribe", "crimespots"],
  },
];

export const caseBySlug = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
