import { type ClassValue, clsx } from "clsx";
import { SEO_DEFAULTS } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPhone(phone: string): string {
  return phone.replace(/\s/g, "");
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + "...";
}

export function getAbsoluteUrl(path: string): string {
  const base = SEO_DEFAULTS.siteUrl.replace(/\/+$/, "");
  const cleanPath = path.replace(/^\/+/, "");
  return `${base}/${cleanPath}`;
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${SEO_DEFAULTS.siteUrl}/#organization`,
    name: "Plaza Dental Care",
    alternateName: "مركز بلازا لرعاية الأسنان",
    description:
      "Premium dental clinic in Alexandria offering general, cosmetic, and restorative dentistry with advanced technology and compassionate care.",
    url: SEO_DEFAULTS.siteUrl,
    telephone: "+20 123 456 7890",
    email: "info@plazadentalcare.com",
    foundingDate: "2015",
    areaServed: ["Alexandria", "Egypt"],
    availableLanguage: ["Arabic", "English"],
    medicalSpecialty: "Dentistry",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al-Ajami, Abou Youssef, Alexandria-Marsa Matrouh Road",
      addressLocality: "Alexandria",
      addressRegion: "Alexandria Governorate",
      addressCountry: "EG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.145,
      longitude: 29.818,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "14:00",
        closes: "21:00",
      },
    ],
    image: `${SEO_DEFAULTS.siteUrl}/images/clinic-og.jpg`,
    sameAs: [
      "https://facebook.com/plazadentalcare",
      "https://instagram.com/plazadentalcare",
      "https://youtube.com/@plazadentalcare",
    ],
    parentOrganization: {
      "@type": "Organization",
      name: "Plaza Dental Care",
    },
  };
}

export function generateDentistSchema(dentist: {
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  description: string;
  image: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: dentist.name,
    alternateName: dentist.nameAr,
    description: dentist.description,
    image: dentist.image,
    url: dentist.url,
    medicalSpecialty: "Dentistry",
    worksFor: {
      "@type": "MedicalClinic",
      "@id": `${SEO_DEFAULTS.siteUrl}/#organization`,
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateReviewSchema(reviews: {
  author: string;
  reviewBody: string;
  ratingValue: number;
  datePublished: string;
}[]) {
  return {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    ratingCount: reviews.length.toString(),
    itemReviewed: {
      "@type": "MedicalClinic",
      name: "Plaza Dental Care",
    },
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      "@type": "Person",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Plaza Dental Care",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url,
    },
  };
}
