import {
  Home,
  HeartHandshake,
  Users,
  ShieldCheck,
  HandHeart,
  Pill,
  CalendarClock,
  Activity,
  Sparkles,
  Network,
  Brain,
  type LucideIcon,
} from "lucide-react"

export const CONTACT = {
  phone: "01234 638991",
  phoneHref: "tel:01234638991",
  phone2: "01234 339478",
  phone2Href: "tel:01234339478",
  hours: "Mon - Fri: 9am - 5pm",
  email: "admin@gellacareservices.net",
  emailHref: "mailto:admin@gellacareservices.net",
  coverage: "Bedford and Surrounding Areas",
  cqcNumber: "1-6721627012",
}

export type NavChild = { label: string; href: string; description?: string }
export type NavItem = { label: string; href: string; children?: NavChild[] }

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      {
        label: "Our Approach",
        href: "/#our-approach",
        description: "Putting people at the centre of everything we do.",
      },
      {
        label: "Working with Professionals",
        href: "/#working-with-professionals",
        description: "Partnering with CMHTs, local authorities and the NHS.",
      },
      {
        label: "Quality & Compliance",
        href: "/#quality-compliance",
        description: "CQC registered, safe and well-governed care.",
      },
    ],
  },
  {
    label: "Our Services",
    href: "/services",
    children: [
      {
        label: "Supported Living",
        href: "/services/supported-living",
        description: "Safe, comfortable homes with tailored support.",
      },
      {
        label: "Home Care",
        href: "/services/home-care",
        description: "Domiciliary care in the comfort of your own home.",
      },
      {
        label: "Outreach Support",
        href: "/services/outreach-support",
        description: "Flexible community-based support.",
      },
    ],
  },
  {
    label: "Who We Support",
    href: "/who-we-support",
    children: [
      {
        label: "Mental Health Conditions",
        href: "/who-we-support#mental-health-conditions",
        description: "Recovery-focused support for a range of needs.",
      },
      {
        label: "Learning Disabilities",
        href: "/who-we-support#learning-disabilities",
        description: "Building independence and daily living skills.",
      },
      {
        label: "Autism",
        href: "/who-we-support#autism",
        description: "Understanding, structured support for each person.",
      },
      {
        label: "Dual Diagnosis",
        href: "/who-we-support#dual-diagnosis",
        description: "Coordinated support for co-occurring needs.",
      },
      {
        label: "Complex Behaviours",
        href: "/who-we-support#complex-behaviours",
        description: "Positive behaviour support, safely delivered.",
      },
    ],
  },
  { label: "Referrals", href: "/referrals" },
  { label: "News", href: "/news" },
  { label: "Contact Us", href: "/contact" },
]

export type Service = {
  slug: string
  title: string
  short: string
  icon: LucideIcon
  color: "green" | "navy" | "purple"
  image: string
  bullets: string[]
  intro: string
  features: { title: string; description: string }[]
  supportIncludes: string[]
}

export const SERVICES: Service[] = [
  {
    slug: "supported-living",
    title: "Supported Living",
    short:
      "Safe, comfortable homes with tailored support to help people live independently.",
    icon: Home,
    color: "green",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80",
    bullets: [
      "24-hour or planned support",
      "Medication support & monitoring",
      "Independent living skills",
      "Tenancy sustainment",
    ],
    intro:
      "Our Supported Living services are designed for adults who need structured support while maintaining control over their own lives. Every support plan is personalised around the individual's strengths, aspirations and recovery journey.",
    supportIncludes: [
      "24-hour or planned support",
      "Medication support and monitoring",
      "Independent living skills",
      "Positive behaviour support",
      "Mental health recovery planning",
      "Tenancy sustainment",
      "Community participation",
      "Budgeting and daily living skills",
      "Health appointments and wellbeing support",
    ],
    features: [
      {
        title: "24/7 or flexible support",
        description:
          "From waking nights to a few visits a week, support flexes around real needs.",
      },
      {
        title: "Tenancy sustainment",
        description:
          "We help people manage their tenancy, bills and responsibilities with confidence.",
      },
      {
        title: "Life skills & daily living",
        description:
          "Cooking, budgeting, cleaning and routines — practical skills for independent living.",
      },
      {
        title: "Community integration",
        description:
          "Building connections, accessing local services and reducing isolation.",
      },
    ],
  },
  {
    slug: "home-care",
    title: "Home Care",
    short: "Domiciliary care and support in the comfort of your own home.",
    icon: HeartHandshake,
    color: "navy",
    image:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=900&q=80",
    bullets: [
      "Personal care",
      "Medication support",
      "Meal preparation & shopping",
      "Companionship & wellbeing",
    ],
    intro:
      "Our Home Care service helps people remain safe, comfortable and independent while continuing to live within familiar surroundings.",
    supportIncludes: [
      "Personal care",
      "Medication support",
      "Meal preparation",
      "Shopping",
      "Domestic support",
      "Companionship",
      "Health and wellbeing monitoring",
      "Daily routine support",
    ],
    features: [
      {
        title: "Personal care",
        description:
          "Dignified support with washing, dressing and daily personal routines.",
      },
      {
        title: "Medication support",
        description:
          "Prompting, administering and safely managing medication as prescribed.",
      },
      {
        title: "Meal preparation & shopping",
        description:
          "Nutritious meals, food shopping and help around the home.",
      },
      {
        title: "Companionship & wellbeing",
        description:
          "Friendly company and emotional support that brightens every visit.",
      },
    ],
  },
  {
    slug: "outreach-support",
    title: "Outreach Support",
    short:
      "Flexible community-based support to help people stay connected and well.",
    icon: Users,
    color: "purple",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    bullets: [
      "Community access",
      "Appointment support",
      "Social inclusion",
      "Crisis prevention planning",
    ],
    intro:
      "Our Outreach Support enables people to access education, employment, healthcare and community activities while reducing isolation and promoting confidence.",
    supportIncludes: [
      "Community access",
      "Appointment support",
      "Social inclusion",
      "Emotional wellbeing",
      "Independent travel training",
      "Crisis prevention planning",
      "Building confidence",
      "Recovery support",
    ],
    features: [
      {
        title: "Emotional wellbeing",
        description:
          "Regular, trusted support to manage mental health and stay well.",
      },
      {
        title: "Accessing services",
        description:
          "Help to engage with health, housing, benefits and local services.",
      },
      {
        title: "Social activities",
        description:
          "Encouraging hobbies, groups and activities that reduce isolation.",
      },
      {
        title: "Crisis prevention",
        description:
          "Spotting early warning signs and putting plans in place to stay safe.",
      },
    ],
  },
]

export const SUPPORT_AREAS_LEFT = [
  "Mental health conditions",
  "Learning disabilities",
  "Autism",
  "Dual diagnosis",
  "Complex emotional needs",
]

export const SUPPORT_AREAS_RIGHT = [
  "Anxiety and depression",
  "Social isolation",
  "Complex behaviours",
  "People leaving hospital",
  "Moving towards independence",
]

export const MENTAL_HEALTH_FEATURES: { label: string; icon: LucideIcon }[] = [
  { label: "Relapse prevention", icon: ShieldCheck },
  { label: "Routine & structure", icon: CalendarClock },
  { label: "Medication support", icon: Pill },
  { label: "Community engagement", icon: Network },
  { label: "Emotional regulation", icon: Brain },
  { label: "Wellbeing & resilience", icon: Sparkles },
]

export type ReferralStep = {
  number: number
  title: string
  description: string
  icon: LucideIcon
}

export const REFERRAL_STEPS: ReferralStep[] = [
  {
    number: 1,
    title: "Send Referral",
    description: "Send referral information securely to our team.",
    icon: HandHeart,
  },
  {
    number: 2,
    title: "Initial Discussion",
    description: "We'll discuss needs and suitability.",
    icon: HeartHandshake,
  },
  {
    number: 3,
    title: "Risk & Needs Review",
    description: "We review risks, needs and support required.",
    icon: Activity,
  },
  {
    number: 4,
    title: "Assessment & Planning",
    description: "We plan a safe and successful transition.",
    icon: Users,
  },
  {
    number: 5,
    title: "Support Begins",
    description: "Support starts and we work towards goals.",
    icon: Home,
  },
]

export const WHY_CHOOSE: { label: string; icon: LucideIcon }[] = [
  { label: "Recovery-Focused Care", icon: Activity },
  { label: "Person-Centred Support", icon: HeartHandshake },
  { label: "Safe & Well Managed", icon: ShieldCheck },
  { label: "Experienced Team", icon: Users },
  { label: "Flexible Support", icon: Sparkles },
  { label: "Trusted Partnerships", icon: Network },
]

export const APPROACH_POINTS = [
  "Build confidence",
  "Develop daily living skills",
  "Improve mental wellbeing",
  "Maintain safe accommodation",
  "Reduce reliance on services where appropriate",
  "Strengthen community connections",
  "Achieve greater independence",
]

export const PROFESSIONAL_PARTNERS = [
  "Community Mental Health Teams (CMHT)",
  "Local Authorities",
  "Integrated Care Boards (ICBs)",
  "NHS Services",
  "Social Workers",
  "Occupational Therapists",
  "Housing Providers",
  "Family Members and Advocates",
]

export const TRUST_BADGES: { label: string; icon: LucideIcon }[] = [
  { label: "Person-Centred Approach", icon: HeartHandshake },
  { label: "Safe, Reliable and Trusted", icon: ShieldCheck },
  { label: "Working in Partnership with Professionals", icon: HandHeart },
]

export type Testimonial = { quote: string; author: string }

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Gella Care Services have been a lifeline for our family. The staff are kind, reliable and truly understand how to support our loved one.",
    author: "Family Member",
  },
  {
    quote:
      "The team took the time to really understand my needs. I finally feel safe, settled and supported in my own home.",
    author: "Person We Support",
  },
  {
    quote:
      "Professional, responsive and genuinely person-centred. Referrals are smooth and communication is excellent throughout.",
    author: "Social Care Professional",
  },
]

export type NewsPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  image: string
}

export const NEWS: NewsPost[] = [
  {
    slug: "welcoming-new-support-workers",
    title: "Welcoming Our New Team of Support Workers",
    excerpt:
      "We're delighted to introduce the dedicated support workers joining Gella Care this season, each bringing compassion and expertise.",
    date: "12 May 2026",
    category: "Our Team",
    image:
      "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "mental-health-awareness-week",
    title: "Supporting Mental Health Awareness Week",
    excerpt:
      "This week our teams came together to champion recovery-focused care and break down the stigma around mental health.",
    date: "5 May 2026",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "rated-good-cqc",
    title: "Proud to Deliver Quality Care You Can Trust",
    excerpt:
      "As a CQC registered provider, we remain committed to safe, effective and person-centred care across everything we do.",
    date: "21 April 2026",
    category: "Quality",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
  },
]

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=80"

export const TESTIMONIAL_IMAGE =
  "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80"
