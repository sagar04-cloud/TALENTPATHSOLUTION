/**
 * Central Configuration for Talent Path Solutions
 * 
 * Replace placeholders with verified client details as confirmed.
 * All phone numbers, emails, WhatsApp endpoints, and metadata are maintained here.
 */

export interface CompanyConfig {
  name: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  phone: {
    display: string;
    raw: string; // E.164 formatted for tel: links
  };
  whatsapp: {
    display: string;
    raw: string; // International format without + or spaces for wa.me link e.g. 919876543210
    defaultMessage: string;
  };
  email: {
    admissions: string;
    support: string;
    recruitment: string;
  };
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    fullFormatted: string;
    googleMapsUrl: string;
  };
  socialLinks: {
    linkedin: string;
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
  };
  analytics: {
    gaMeasurementId: string; // e.g. G-XXXXXXXXXX
  };
  siteUrl: string;
  operatingHours: string;
  logoUrl: string;
  iconUrl: string;
}

export const COMPANY_CONFIG: CompanyConfig = {
  name: "Talent Path Solutions",
  tagline: "Your Next Step Starts Here",
  logoUrl: "/logo.png",
  iconUrl: "/logo-icon.png",
  shortDescription: "Empowering individuals and institutions through career guidance, flexible degrees, school education programs, and professional recruitment.",
  longDescription: "Talent Path Solutions is a dedicated education consultancy, career advisory, and workforce recruitment firm. We bridge the gap between academic aspiration and professional realization by delivering personalized guidance, flexible learning pathways, and trusted corporate talent solutions.",
  phone: {
    display: "+91 97389 29550", // Verified phone number
    raw: "+919738929550",
  },
  whatsapp: {
    display: "+91 97389 29550", // Verified WhatsApp number
    raw: "919738929550",
    defaultMessage: "Hello Talent Path Solutions! I would like to inquire about your programs and career guidance services.",
  },
  email: {
    admissions: "talentpathsolutions1@gmail.com",
    support: "talentpathsolutions1@gmail.com",
    recruitment: "talentpathsolutions1@gmail.com",
  },
  address: {
    street: "Vijayanagar, West Bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    postalCode: "560040",
    fullFormatted: "Vijayanagar, Near Vijayanagar Metro Station, Bengaluru, Karnataka 560040",
    googleMapsUrl: "https://maps.google.com/?q=Talent+Path+Solutions+Vijayanagar+Bengaluru",
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/talent-path-solutions",
    facebook: "https://www.facebook.com/talentpathsolutions",
    instagram: "https://www.instagram.com/talentpathsolutions",
    twitter: "https://twitter.com/talentpathsol",
    youtube: "https://www.youtube.com/@talentpathsolutions",
  },
  analytics: {
    gaMeasurementId: "G-XXXXXXXXXX", // Replace with client's GA4 Measurement ID
  },
  siteUrl: "https://www.talentpathsolutions.org",
  operatingHours: "Monday – Saturday: 9:30 AM – 6:30 PM IST",
};
