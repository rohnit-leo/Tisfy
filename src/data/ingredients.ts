import { IngredientInfo } from "../types";

export const INGREDIENTS: IngredientInfo[] = [
  {
    id: "bis-amino",
    name: "Bis-Aminopropyl Diglycol Dimaleate",
    scientificName: "Bis-Aminopropyl Diglycol Dimaleate",
    category: "Hair Bond Repair",
    safetyRating: "EWG 1 (Safest)",
    description: "The patented active ingredient behind Olaplex. It actively cross-links single sulfur hydrogen bonds back into strong disulfide bonds inside damaged hair cortices.",
    benefits: [
      "Relinks broken disulfide bonds from bleach and heat",
      "Restores structural integrity and natural bounce",
      "Permanent repair until hair is chemically processed again"
    ],
    matchedProducts: ["olaplex-no3"]
  },
  {
    id: "peptides-amino",
    name: "Peptides Bonder & 5 Amino Acids",
    scientificName: "Hydrolyzed Vegetable Protein & Oligopeptides",
    category: "Hair Bond Repair",
    safetyRating: "Dermatologist Approved",
    description: "Breakthrough molecular repair complex that decomposes hair damage into fundamental amino components and rebuilds hair structure from within.",
    benefits: [
      "Reconstructs 2 years of hair damage in one wash",
      "Fills porous micro-gaps in hair cuticles",
      "Prevents protein leaching during hot water washes"
    ],
    matchedProducts: ["loreal-absolut-repair"]
  },
  {
    id: "argan-oil",
    name: "Cold-Pressed Argan Oil",
    scientificName: "Argania Spinosa Kernel Oil",
    category: "Nourishing Oil",
    safetyRating: "EWG 1 (Safest)",
    description: "Rich in essential fatty acids (Oleic & Linoleic acid), Vitamin E, and squalene. Extracted directly from Moroccan Argan tree kernels.",
    benefits: [
      "Smooths flyaways and seals split ends",
      "Shields hair shaft from environmental pollution",
      "Imparts 118% more natural light reflection"
    ],
    matchedProducts: ["moroccanoil-treatment-oil", "kerastase-elixir-ultime"]
  },
  {
    id: "niacinamide",
    name: "Niacinamide (Vitamin B3)",
    scientificName: "Nicotinamide 10% Clinical Grade",
    category: "Exfoliating Acid",
    safetyRating: "Dermatologist Approved",
    description: "Multi-functional water-soluble vitamin that strengthens skin moisture barrier, regulates oil gland activity, and inhibits melanosome transfer.",
    benefits: [
      "Minimizes enlarged pores and regulates sebum",
      "Fades hyperpigmentation and acne marks",
      "Calms redness and scalp inflammation"
    ],
    matchedProducts: ["cetaphil-gentle-cleanser", "plum-niacinamide-serum"]
  },
  {
    id: "hyaluronic-acid",
    name: "Multi-Molecular Hyaluronic Acid",
    scientificName: "Sodium Hyaluronate Crosspolymer",
    category: "Hydration",
    safetyRating: "EWG 1 (Safest)",
    description: "Holds up to 1,000 times its weight in water. Multi-weight molecules penetrate deep dermal layers while forming a breathable moisture veil on top.",
    benefits: [
      "Plumps fine dehydration lines immediately",
      "Increases skin moisture content by +140%",
      "Provides weightless scalp hydration"
    ],
    matchedProducts: ["o3plus-bridal-facial-kit", "cetaphil-gentle-cleanser"]
  }
];
