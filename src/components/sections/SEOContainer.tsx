import React, { useEffect } from "react";
import { PageView } from "../../types";

interface SEOContainerProps {
  activeView: PageView;
}

export const SEOContainer: React.FC<SEOContainerProps> = ({ activeView }) => {
  useEffect(() => {
    // Dynamic Page Titles
    const titles: Record<PageView, string> = {
      home: "TISFY SHOP | Premium Professional Salon Haircare, Skincare & Electronics",
      shop: "Shop Salon Products Online | Olaplex, Dyson, L'Oréal, Wella | TISFY SHOP",
      "ai-routine": "AI Beauty Routine Builder | Personalized Salon Consultation | TISFY SHOP",
      quiz: "Hair & Skin Diagnostic Quiz | Instant Prescriptions | TISFY SHOP",
      "salon-pro": "Salon Pro Wholesale Portal | Bulk Backbar & GST Invoices | TISFY SHOP",
      authenticity: "100% Genuine Authenticity Guarantee & Batch Code Verification | TISFY SHOP",
      ingredients: "Active Ingredient Encyclopedia & Formulation Guide | TISFY SHOP",
      encyclopedia: "Active Ingredient Encyclopedia & Formulation Guide | TISFY SHOP",
      journal: "The Beauty Journal | Editorial Salon Guides & Trend Reports | TISFY SHOP",
      forms: "Salon Registration & Interactive Portals | TISFY SHOP",
      about: "About TISFY SHOP | India's #1 Authentic Salon Marketplace",
      contact: "Contact Us & WhatsApp Helpline (6363250118) | TISFY SHOP",
      orders: "My Orders & Wholesale History | TISFY SHOP",
      history: "My Order History | TISFY SHOP",
      brands: "Official Partner Brands | Shop Authorized Beauty Brands | TISFY SHOP",
      admin: "Tisfy Shop Control Center & CRM Admin Panel | Realtime Management"
    };

    document.title = titles[activeView] || titles.home;

    // Inject Enterprise Schema.org JSON-LD
    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      "name": "TISFY SHOP",
      "url": "https://tisfyshop.com",
      "logo": "https://tisfyshop.com/logo.png",
      "image": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
      "description": "India's premier marketplace for 100% authentic professional salon haircare, skincare, and beauty electronics.",
      "telephone": "+916363250118",
      "email": "info@tisfyshop.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "301 R.K Plaza, Basement Shop B-1, Old Tharagupet",
        "addressLocality": "Bengaluru",
        "addressRegion": "Karnataka",
        "postalCode": "560053",
        "addressCountry": "IN"
      },
      "priceRange": "₹₹₹",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "19:30"
      }
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "tisfy-schema-jsonld";
    script.text = JSON.stringify(organizationSchema);

    const existingScript = document.getElementById("tisfy-schema-jsonld");
    if (existingScript) {
      existingScript.remove();
    }
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById("tisfy-schema-jsonld");
      if (s) s.remove();
    };
  }, [activeView]);

  return null;
};
