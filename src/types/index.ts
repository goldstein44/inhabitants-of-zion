export interface SiteConfig {
  organisationName: string;
  brandName: string;
  website: string;
  email: string;
  phone: string;
  phoneTel: string;
  whatsapp: string;
  whatsappLink: string;
  address: string;
  addressShort: string;
  mission: string;
  donationNotice: string;
  bankDetails: {
    bankName: string;
    accountName: string;
    accountNumber: string;
  } | null;
}

export type ImpactCategory =
  | "Widow Empowerment"
  | "Financial Assistance"
  | "Business Grants"
  | "Scholarships"
  | "Skills Acquisition"
  | "Vocational Training"
  | "Community Outreach"
  | "Welfare Support"
  | "Educational Support"
  | "Other Charitable Activities";

export interface ImpactStory {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullStory: string;
  featuredImage: string;
  gallery: string[];
  date: string; // ISO format YYYY-MM-DD
  location: string;
  category: ImpactCategory;
  beneficiaries?: number;
  imageAlt: string;
  isSample?: boolean; // true = placeholder content
}

export interface Programme {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string; // lucide icon name
  image: string;
  color: string;
}