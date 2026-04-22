// ============================================
// contentData.tsx
// Content for any main section of the App page
// ============================================
import ImageHPao from '../assets/haunanipao.png';
import ImageMyArt from '../assets/rangitoto2026.png';

import {
  Calendar,  Github,  Linkedin,  Link2,  Menu,  X,  Code,  Users,  Lightbulb,  Palette,  Target,  Compass,  MessageCircle,  Search,  ArrowRight,  ArrowUpRight,  Sparkles,} from "lucide-react";

export const iconMap: Record<string, React.ReactNode> = {
  Target: <Target size={32} />,
  Users: <Users size={32} />,
  Search: <Search size={32} />,
  MessageCircle: <MessageCircle size={32} />,
  Palette: <Palette size={32} />,
  Compass: <Compass size={32} />,
  Lightbulb: <Lightbulb size={32} />,
  Code: <Code size={32} />,
  Calendar: <Calendar size={20} />,
  Linkedin: <Linkedin size={20} />,
  Github: <Github size={20} />,
  Link2: <Link2 size={20} />,
};

export const hero = {
  badge: "Open to new opportunities",
  heading1: "Maker,",
  heading2: "Mentor,",
  heading3: "Curious Collaborator.",
  tagline: "Kia Ora, I\'m Haunani Pao",
  description:
    "description",
  connect: "Find me:",
  location: "Auckland,NZ · Tāmaki Makaurau, Aotearoa",
  rights: "Right to Work in NZ & US",
};

export const moonIntro = {
    sectionLabel: "label",
    heading1: "Practice ",
    heading2: "Makes Permanent",
    desc: "Select a date to see the position of the moon, or interact with the cycle directly. Explore the traditional Hawaiian night and its modern context.", 
    src: ImageMyArt,
    alt: "",
  };

export const sourceIntro = {
    sectionLabel: "Sources",
    heading1: "Sources that helped me understand the moon situation. ",
    desc: "description",
  };

export const sources = [  
  {
    tag: "tags ",
    title: "Kaulana Mahina – The Hawaiian Lunar Calendar",
    author: "Leilehua Yuen",
    desc: "'Position of the moon', that is Kaulana Mahina. As Hawaiians, our months are the months of the moon. They follow her growth, her fullness, and her waning. We count our 'days' from nightfall, Pō, the time of the moon. Or, perhaps, we really count them from moonrise, which changes, night by night, through the month.",
    link: "https://www.kaahelehawaii.com/kaulana-mahina-the-hawaiian-lunar-calendar/",
    linkText: "View Source",
  },
  {
    tag: "tags ",
    title: "Title",
    desc: "description and links",
    link: "https://link",
    linkText: "View Source",
  },
  {
    tag: "tags ",
    title: "Title",
    desc: "description and links",
    link: "https://link",
    linkText: "View Source",
  },
  {
    tag: "tags ",
    title: "Title",
    desc: "description and links",
    link: "https://link",
    linkText: "View Source",
  },
];

// For future idea still brewing in the cranium.
export const aboutNani = {
  facts: [
    {
      label: "Currently",
      value:
        "Returning to active work · Coaching · Managing UX Auckland · Growing vibe coding skills",
    },
    {
      label: "Work Rights",
      value: "Available to work legally in both USA and Aotearoa / New Zealand",
    },
    {
      label: "Outside Work",
      value: "Art journey in traditional & digital mediums",
    },
    {
      label: "Volunteering",
      value: "UX Auckland · ADPList mentor · Wāhine in Tech founder",
    },
  ],
};

export const contact = {
  sectionLabel: "Get in touch", 
  heading1: "Let's ",
  heading2: "Talk",
  desc1: "Open to freelance/contract opportunities in UX/Product Design, Coding and Web3.",
  desc2: "Open to UX/Product Design, Coding and Web3 opportunities.",
  links: [
    {
      label: "Let's Talk",
      href: "https://calendly.com/uxauckland/meet-with-haunani",
      icon: "Calendar",
      primary: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/haunani/",
      icon: "Linkedin",
      primary: false,
    },
    {
      label: "GitHub",
      href: "https://github.com/haunanipao",
      icon: "Github",
      primary: false,
    },
    {
      label: "CV on Linktree",
      href: "https://linktr.ee/haunanipao",
      icon: "Link2",
      primary: false,
    },
  ],
};
