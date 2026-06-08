import { siteConfig } from "@/content/site-config";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": siteConfig.seo.canonicalUrl,
    "name": siteConfig.companyName,
    "url": siteConfig.seo.canonicalUrl,
    "logo": `${siteConfig.seo.canonicalUrl}/logo.png`,
    "image": siteConfig.portfolio[0]?.image || "",
    "description": siteConfig.description,
    "telephone": siteConfig.contacts.primaryPhone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.street,
      "addressLocality": siteConfig.address.city,
      "addressRegion": siteConfig.address.state,
      "postalCode": siteConfig.address.zip,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 20.9042, // Coordinates of Dhule, Maharashtra
      "longitude": 74.7749
    },
    "priceRange": "$$",
    "areaServed": siteConfig.serviceAreas.map(area => ({
      "@type": "Place",
      "name": area
    })),
    "sameAs": [
      siteConfig.socials.instagramUrl
    ]
  };
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": siteConfig.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function getServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": siteConfig.services.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.title,
        "description": service.shortDesc,
        "provider": {
          "@type": "HomeAndConstructionBusiness",
          "name": siteConfig.companyName
        }
      }
    }))
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}
