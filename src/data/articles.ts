import { ConcernArticle } from "../types";

export const JOURNAL_ARTICLES: ConcernArticle[] = [
  {
    id: "art-1",
    title: "The Science of Hair Bond Building: Olaplex vs Molecular Peptides",
    category: "hair",
    excerpt: "Understanding how patented bond relinking molecules repair severe chemical damage from within the cortex.",
    content: `When hair undergoes bleaching, perm, or extreme heat styling, the internal disulfide bonds that give hair its strength and elasticity break apart. Traditional conditioners only coat the outer cuticle with silicones for temporary softness. Modern salon technology like Olaplex No.3 and L'Oréal Absolut Repair Molecular penetrate deep into the cortex to physically reconnect broken bonds and inject essential amino acids...`,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    readTime: "4 min read",
    author: "Master Stylist Rahul Verma",
    date: "July 24, 2026",
    recommendedProductIds: ["olaplex-no3", "loreal-absolut-repair"]
  },
  {
    id: "art-2",
    title: "How Celebrity Salons Achieve the 'Glass Hair' Blowout in Humidity",
    category: "salon",
    excerpt: "The exact 4-step sequence used by top stylists in Mumbai and Bengaluru for mirror-like shine.",
    content: `Glass hair is defined by ultra-smooth, high-shine hair that moves like silk. Achieving this in humid tropical climates requires precise moisture layering: first washing with a sulfate-free bond shampoo, applying a silk amino mask under heat, blow-drying with ionic sensor airflow, and finishing with a titanium straightener glide...`,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    readTime: "6 min read",
    author: "Creative Director Priya Kapoor",
    date: "July 18, 2026",
    recommendedProductIds: ["dyson-airwrap-multi-styler", "ikonic-pro-straightener", "moroccanoil-treatment-oil"]
  },
  {
    id: "art-3",
    title: "10-Step European Oxygen Facial: The Secret to Instant Glass Skin Glow",
    category: "skin",
    excerpt: "Why professional oxygen therapy is replacing traditional bleach facials in luxury beauty clinics.",
    content: `Traditional salon facials often relied on harsh bleaching agents that sensitized the skin barrier. The new gold standard—O3+ European Oxygenated Treatment—delivers pure oxygen molecules combined with L-Ascorbic acid directly into epidermal cells, stimulating micro-circulation and producing a natural glow...`,
    image: "https://images.unsplash.com/photo-1512290900673-70020f18a5f8?auto=format&fit=crop&w=800&q=80",
    readTime: "5 min read",
    author: "Dr. Meera Sen, Senior Dermatologist",
    date: "July 10, 2026",
    recommendedProductIds: ["o3plus-bridal-facial-kit", "plum-niacinamide-serum"]
  }
];
