import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
  active?: boolean;
  sublinks?: LinkType[];
}

export interface TopbarData {
  email: string;
  phone: string;
  socials: { icon: string; href: string }[];
}

export interface HeaderData {
  topbar: TopbarData;
  logo_image: string;
  logo_text: string;
  links: LinkType[];
  button_text: string;
  button_link: string;
}

export interface FooterData {
  logo_image: string;
  logo_text: string;
  description: string;
  socials: { icon: string; href: string }[];
  quick_links_title: string;
  quick_links: LinkType[];
  company_links_title: string;
  company_links: LinkType[];
  resources_links_title: string;
  resources_links: LinkType[];
  legal_links_title: string;
  legal_links: LinkType[];
  copyright: string;
  powered_by?: { label: string; href: string };
}

export interface HeroSlide {
  eyebrow: string;
  title_line1: string;
  title_highlight: string;
  title_end: string;
  description: string;
  button_text: string;
  button_link: string;
  image: string;
}

export interface HeroSectionData {
  slides: HeroSlide[];
}

export interface AboutFeatureItem {
  icon: string;
  title: string;
}

export interface AboutSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  title_end: string;
  description: string;
  image_main: string;
  image_secondary: string;
  experience_number: string;
  experience_label: string;
  features: AboutFeatureItem[];
  button_text: string;
  button_link: string;
}

export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  description: string;
  full_description: string;
  features: string[];
  pillars?: { icon: string; title: string; text: string }[];
  image: string;
  button_text: string;
}

export interface ServicesSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  items: ServiceItem[];
}

export interface ProcessStep {
  step: string;
  icon: string;
  title: string;
  description: string;
}

export interface ProcessSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  steps: ProcessStep[];
}

export interface CtaBannerData {
  eyebrow: string;
  title_line1: string;
  title_highlight: string;
  title_end: string;
  description: string;
  button_text: string;
  button_link: string;
  image: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
}

export interface TestimonialsSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface BlogPost {
  slug: string;
  day: string;
  month: string;
  author: string;
  category: string;
  title: string;
  excerpt: string;
  content: string[];
  highlights?: { icon: string; title: string; text: string }[];
  quote?: string;
  image: string;
  read_time: string;
}

export interface BlogSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  items: BlogPost[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  image?: string;
  cta_title?: string;
  cta_text?: string;
  cta_button?: string;
  cta_href?: string;
  items: FaqItem[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  email?: string;
  stats?: { icon: string; value: string; label: string }[];
  about_paragraphs?: string[];
  expertise?: string[];
  responsibilities?: string[];
  skills?: { name: string; value: number }[];
  image: string;
}

export interface TeamSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  members: TeamMember[];
}

export interface CareerOpening {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export interface CareerSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  openings: CareerOpening[];
}

export interface ContactSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
}

export interface LegalSectionData {
  title: string;
  last_updated: string;
  sections: { heading: string; body: string }[];
}

export interface MissionVisionPillar {
  icon: string;
  title: string;
  text: string;
}

export interface MissionVisionSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  image: string;
  pillars: MissionVisionPillar[];
}

export interface WhyChooseUsSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  image: string;
  items: { icon: string; title: string; text: string }[];
}

export interface AwardItem {
  icon: string;
  title: string;
  description: string;
  year: string;
  image: string;
}

export interface AwardsSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  items: AwardItem[];
}

export interface ProjectItem {
  icon: string;
  title: string;
  category: string;
  image: string;
}

export interface ProjectsSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  items: ProjectItem[];
}

export const common = data.common as {
  Header: HeaderData;
  Footer: FooterData;
};

const template = data.categories.ITServices.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;
