import type { ComponentType } from "react";
import {
  AnalyticsIcon,
  BookStepIcon,
  ClockIcon,
  CompleteStepIcon,
  DeliveryIcon,
  DispatchIcon,
  DriverIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  LinkedInIcon,
  OptimizeStepIcon,
  PhoneIcon,
  PremiumIcon,
  ReturnIcon,
  RouteTrackingIcon,
  SecurityIcon,
  TrackStepIcon,
  XIcon,
  type IconProps,
} from "./icons";
import type { AccentTone } from "./theme";

export type IconComponent = ComponentType<IconProps>;

export const siteMeta = {
  title: "UKDrive | Ride Sharing, Ride Share & Porter Delivery",
  description:
    "UKDrive connects passengers and drivers for rides, porter delivery, and ride sharing with live tracking, OTP verification, and flexible payments.",
} as const;

export const ukdriveIntent = {
  productType: "Ride-sharing and local mobility app",
  audience: "Passengers, drivers, and local users who need rides or deliveries",
  promise:
    "Book rides fast, track in real time, verify safely, and pay the way you prefer.",
  colorIntent: {
    passengerPrimary: {
      hex: "#F36D14",
      meaning: "quick booking, movement, and passenger-first actions",
    },
    passengerDeep: {
      hex: "#EA580C",
      meaning: "high-emphasis buttons and conversion moments",
    },
    passengerSoft: {
      hex: "#FFF0E8",
      meaning: "friendly background highlights and low-noise surfaces",
    },
  },
} as const;

export const heroContent = {
  eyebrow: "Ride Sharing + Delivery In One App",
  title: "Book Rides, Send Packages, Join Ride Shares.",
  description:
    "UKDrive helps passengers and drivers connect quickly with live GPS tracking, OTP ride verification, and seamless in-app payments.",
  primaryCta: { label: "Get The App", href: "#cta" },
  secondaryCta: { label: "Become A Driver", href: "#cta" },
  proofPoints: [
    {
      label: "Ride, Ride Share, and Porter in one place",
      tone: "rider" as const,
    },
    {
      label: "Live map + OTP verification for safer trips",
      tone: "driver" as const,
    },
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navbarContent = {
  brand: "UKDrive",
  links: [
    { label: "About", href: "#about" },
    { label: "Features", href: "#features" },
    { label: "Showcase", href: "#showcase" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  primaryCta: { label: "Download App", href: "#cta" },
} as const;

export type AboutHighlight = {
  label: string;
  tone: AccentTone;
};

export const aboutSection = {
  eyebrow: "About UKDrive",
  title: "Driving Uttarakhand Forward",
  summary:
    "From cab bookings and ride sharing to local delivery services, UKDrive is designed to support both riders and drivers with transparency, security, and 24x7 support.",
  highlights: [
    { label: "Built for Uttarakhand", tone: "rider" as const },
    { label: "Verified", tone: "driver" as const },
    { label: "Safety & 24x7", tone: "success" as const },
  ] satisfies AboutHighlight[],
  badge: "India's Beloved Bike Taxi Service",
  story:
    "UKDRIVE was born from a simple but powerful idea: solving everyday transportation challenges with trust, transparency, and technology. In many cities and towns, daily commuting and local deliveries still face issues like pricing confusion, driver availability, and lack of accountability.",
  localFirst:
    "We saw an opportunity to create a platform that works for both passengers and drivers - one that is fair, community-focused, and easy to use. UKDRIVE is built with real-world local needs in mind, not just big-city assumptions.",
  identityTitle: "We're Not Just a Ride App. We're UKDrive.",
  identityDescription:
    "UKDrive connects passengers, drivers, and delivery partners through a secure, reliable, and local-first mobility platform designed specially for Uttarakhand.",
  missionTitle: "Our Mission",
  mission:
    "To provide safe, affordable, and reliable mobility while empowering local drivers with sustainable income opportunities.",
  visionTitle: "Our Vision",
  vision:
    "To become India's most trusted local mobility and delivery network, built on fairness, respect, and innovation.",
  valuesTitle: "Our Values",
  values: "Transparency • Community • Reliability • Growth with purpose",
  lookingAheadTitle: "Looking Ahead",
  lookingAhead:
    "Our journey has just begun. With every city we enter, our focus remains the same: empowering drivers, serving passengers, and strengthening local mobility ecosystems. UKDrive is not just a platform; it's a long-term commitment to sustainable growth.",
} as const;

export type FeatureItem = {
  tone: AccentTone;
  icon: IconComponent;
  title: string;
  description: string;
};

export const featureSection = {
  eyebrow: "Features",
  title: "Everything you need for daily rides and deliveries",
  description:
    "From instant booking to payment and support, UKDrive keeps every trip clear, safe, and easy to complete.",
} as const;

export const featureItems: FeatureItem[] = [
  {
    tone: "rider",
    icon: DispatchIcon,
    title: "Instant Ride Booking",
    description:
      "Request a nearby driver in seconds with upfront ride options and ETA visibility.",
  },
  {
    tone: "driver",
    icon: RouteTrackingIcon,
    title: "Live Ride Tracking",
    description:
      "Track your driver on the map in real time from acceptance to drop-off.",
  },
  {
    tone: "info",
    icon: CompleteStepIcon,
    title: "OTP Trip Verification",
    description:
      "Start rides securely using in-app verification codes for passenger and driver safety.",
  },
  {
    tone: "success",
    icon: AnalyticsIcon,
    title: "Flexible Payments",
    description:
      "Pay using wallet, online methods, or cash based on what works best for each trip.",
  },
  {
    tone: "rider",
    icon: DeliveryIcon,
    title: "Porter Delivery",
    description:
      "Send packages with route tracking, pickup/drop contacts, and category-based delivery options.",
  },
  {
    tone: "driver",
    icon: DriverIcon,
    title: "Ride Share (Car Pool)",
    description:
      "Join available ride shares or manage pooled trips with seat and member controls.",
  },
];

export type ShowcaseInsight = {
  label: string;
  value: string;
  tone: AccentTone;
};

export type ShowcaseScreen = {
  tone: AccentTone;
  secondaryTone?: AccentTone;
  name: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  metricLabel: string;
  metricValue: string;
  etaLabel: string;
  insights: [ShowcaseInsight, ShowcaseInsight];
};

export const showcaseSection = {
  eyebrow: "App Showcase",
  title: "Built for real passengers and drivers on the move",
  description:
    "Explore the core UKDrive flows: booking a ride, tracking active trips, sending packages, and managing ride shares.",
} as const;

export const showcaseScreens: ShowcaseScreen[] = [
  {
    tone: "rider",
    secondaryTone: "driver",
    name: "Book Ride",
    subtitle: "Nearby drivers + fare options",
    imageSrc: "/assets/Bookaride.jpeg",
    imageAlt: "UKDrive book a ride screen with pickup and destination flow",
    metricLabel: "Closest driver",
    metricValue: "3 min",
    etaLabel: "ETA 4m",
    insights: [
      { label: "Ride options", value: "4", tone: "rider" },
      { label: "Fare estimate", value: "₹189", tone: "driver" },
    ],
  },
  {
    tone: "driver",
    secondaryTone: "info",
    name: "Active Ride",
    subtitle: "Live status + map tracking",
    imageSrc: "/assets/HomeScreen.jpeg",
    imageAlt: "UKDrive home and active ride status screen",
    metricLabel: "Trip status",
    metricValue: "In Progress",
    etaLabel: "ETA 6m",
    insights: [
      { label: "Verification", value: "OTP Ready", tone: "driver" },
      { label: "Support", value: "Call/Chat", tone: "info" },
    ],
  },
  {
    tone: "info",
    secondaryTone: "success",
    name: "Porter Delivery",
    subtitle: "Package pickup to drop",
    imageSrc: "/assets/Parcel.jpeg",
    imageAlt: "UKDrive porter delivery booking and package flow screen",
    metricLabel: "Delivery status",
    metricValue: "On Route",
    etaLabel: "ETA 9m",
    insights: [
      { label: "Package type", value: "Electronics", tone: "info" },
      { label: "Pay by", value: "Sender", tone: "success" },
    ],
  },
  {
    tone: "success",
    secondaryTone: "driver",
    name: "Ride Share",
    subtitle: "Find and join pools",
    imageSrc: "/assets/landingScreen.jpeg",
    imageAlt: "UKDrive ride share and passenger landing screen",
    metricLabel: "Available seats",
    metricValue: "2",
    etaLabel: "Departs 10m",
    insights: [
      { label: "Passengers", value: "3/5", tone: "success" },
      { label: "Fare per seat", value: "₹74", tone: "driver" },
    ],
  },
];

export type WorkflowStep = {
  tone: AccentTone;
  icon: IconComponent;
  title: string;
  description: string;
};

export const workflowSection = {
  eyebrow: "How It Works",
  title: "From request to drop-off in four simple steps",
  description:
    "UKDrive keeps ride flow predictable for both passengers and drivers, with live status at every stage.",
} as const;

export const workflowSteps: WorkflowStep[] = [
  {
    tone: "rider",
    icon: BookStepIcon,
    title: "Set Route",
    description:
      "Choose pickup and destination, then pick your ride or service type.",
  },
  {
    tone: "driver",
    icon: TrackStepIcon,
    title: "Match + Track",
    description:
      "Get matched with a driver and track arrival in real time on the map.",
  },
  {
    tone: "info",
    icon: CompleteStepIcon,
    title: "Verify + Ride",
    description:
      "Use OTP verification and start the ride with clear in-app trip status.",
  },
  {
    tone: "success",
    icon: OptimizeStepIcon,
    title: "Pay + Rate",
    description:
      "Complete payment through your preferred method and share trip feedback.",
  },
];

export type StatItem = {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  helper: string;
};

export const trustSection = {
  eyebrow: "Stats + Trust",
  title: "Trusted for everyday rides and local delivery",
  description:
    "Passengers and drivers rely on UKDrive for transparent trip status, safe verification, and consistent support.",
} as const;

export const trustStats: StatItem[] = [
  {
    value: 25000,
    suffix: "+",
    label: "Active passengers",
    helper: "People use UKDrive daily for rides, delivery, and ride share.",
  },
  {
    value: 980000,
    suffix: "+",
    label: "Trips completed",
    helper: "Ride and delivery requests completed with live tracking updates.",
  },
  {
    value: 4.9,
    suffix: "/5",
    decimals: 1,
    label: "Platform rating",
    helper: "Rated highly by both passengers and driver partners.",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sophie Carter",
    role: "Daily Passenger",
    quote:
      "Booking is fast, tracking is accurate, and I always know exactly when my ride will arrive.",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    role: "Driver Partner",
    quote:
      "The app flow is clear for drivers, from accepting rides to tracking payment status.",
    rating: 5,
  },
  {
    name: "Liam Walker",
    role: "Local Business Owner",
    quote:
      "Porter delivery inside UKDrive helped us send urgent packages without switching apps.",
    rating: 5,
  },
];

export type TrustBadge = {
  tone: AccentTone;
  icon: IconComponent;
  title: string;
  description: string;
};

export const trustBadges: TrustBadge[] = [
  {
    tone: "rider",
    icon: RouteTrackingIcon,
    title: "Live GPS Visibility",
    description:
      "Track ride and delivery progress in real time from pickup to completion.",
  },
  {
    tone: "info",
    icon: SecurityIcon,
    title: "OTP Verification",
    description:
      "Passenger-driver OTP checks add an extra layer of trip-start safety.",
  },
  {
    tone: "driver",
    icon: ReturnIcon,
    title: "Flexible Payments",
    description:
      "Support for wallet, online, and cash flows across ride experiences.",
  },
  {
    tone: "success",
    icon: DeliveryIcon,
    title: "Porter + Ride Share",
    description:
      "Book deliveries and join car pools directly from the same mobile app.",
  },
  {
    tone: "driver",
    icon: PremiumIcon,
    title: "Dual User Modes",
    description:
      "Passenger and driver experiences are both optimized inside one platform.",
  },
];

export type ContactMethod = {
  tone: AccentTone;
  icon: IconComponent;
  title: string;
  value: string;
  href?: string;
};

export type ContactField = {
  id: string;
  label: string;
  placeholder: string;
  type: "text" | "tel" | "email" | "textarea";
  required?: boolean;
};

export const contactSection = {
  eyebrow: "Contact Us",
  title:
    "Have questions, feedback, or business inquiries? We are here to help and would love to hear from you.",
  getInTouchTitle: "Get in Touch",
  getInTouchDescription:
    "Reach us anytime via phone or email. Our support team usually responds within 24 hours.",
  methods: [
    {
      tone: "rider" as const,
      icon: PhoneIcon,
      title: "Phone",
      value: "+91 95205 59469",
      href: "tel:+919520559469",
    },
    {
      tone: "driver" as const,
      icon: MailIcon,
      title: "Email",
      value: "support@ukdrive.in",
      href: "mailto:support@ukdrive.in",
    },
    {
      tone: "info" as const,
      icon: MapPinIcon,
      title: "Office Address",
      value: "Durgapuri, Kotdwara, Uttarakhand - 246149",
    },
    {
      tone: "success" as const,
      icon: ClockIcon,
      title: "Office Hours",
      value: "Mon - Sat: 9:00 AM - 7:00 PM",
    },
  ] satisfies ContactMethod[],
  formTitle: "Send Us a Message",
  formDescription:
    "Fill out the form below and our team will contact you shortly.",
  formSubmitLabel: "Submit Inquiry",
  connectTitle: "Connect With Us",
  connectDescription:
    "Follow us on social media or reach out directly via email.",
  mapTitle: "Find Us on Map",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Durgapuri,Kotdwara,Uttarakhand,246149&output=embed",
  mapCta: {
    label: "Open Location",
    href: "https://maps.google.com/?q=Durgapuri,Kotdwara,Uttarakhand,246149",
  },
} as const;

export const contactFields: ContactField[] = [
  {
    id: "name",
    label: "Your Name",
    placeholder: "Enter full name",
    type: "text",
    required: true,
  },
  {
    id: "phone",
    label: "Phone Number",
    placeholder: "+91 XXXXX XXXXX",
    type: "tel",
    required: true,
  },
  {
    id: "email",
    label: "Email Address",
    placeholder: "your@email.com",
    type: "email",
  },
  {
    id: "subject",
    label: "Subject",
    placeholder: "How can we help?",
    type: "text",
  },
  {
    id: "message",
    label: "Message",
    placeholder: "Write your message here...",
    type: "textarea",
    required: true,
  },
];

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterGroup = {
  title: string;
  links: FooterLink[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: IconComponent;
};

export const footerContent = {
  eyebrow: "Ready To Ride",
  title: "Use UKDrive for rides, ride shares, and porter deliveries",
  description:
    "Passengers can book and track instantly, while drivers get clear trip flow, verification, and payout-ready experiences.",
  primaryCta: { label: "Download App", href: "#" },
  secondaryCta: { label: "Drive With UKDrive", href: "#" },
  summary:
    "A modern ride-sharing app for rides, ride share, and local package delivery.",
} as const;

export const footerGroups: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Book Ride", href: "#showcase" },
      { label: "Ride Share", href: "#showcase" },
      { label: "Porter Delivery", href: "#showcase" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Driver Partners", href: "#" },
      // { label: "Careers", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Support", href: "#" },
      { label: "Wallet", href: "#" },
      { label: "Security", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "#", icon: LinkedInIcon },
  { label: "X", href: "#", icon: XIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
];
