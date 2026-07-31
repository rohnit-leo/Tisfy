export interface ConcernGuide {
  id: string;
  category: "hair" | "skin" | "salon";
  concernName: string;
  symptoms: string[];
  rootCauses: string[];
  salonProtocol: string[];
  recommendedProductIds: string[];
  proQuote: string;
}

export const CONCERNS_ENCYCLOPEDIA: ConcernGuide[] = [
  {
    id: "chemical-bleach-damage",
    category: "hair",
    concernName: "Bleach & Chemical Processing Damage",
    symptoms: [
      "Hair snapping when wet",
      "Gummy or elastic texture after shampoo",
      "Extreme brassiness and porosity",
      "Split ends traveling up the shaft"
    ],
    rootCauses: [
      "Bleach oxidation breaking sulfur-sulfur bonds inside hair cortex",
      "High pH developer stripping natural lipid coating",
      "Excessive heat styling on compromised hair"
    ],
    salonProtocol: [
      "Phase 1: Weekly Bond Relinking with Olaplex No.3 treatment",
      "Phase 2: Molecular Amino Cleansing with L'Oréal Absolut Repair Molecular",
      "Phase 3: Lipid sealing with Argan Oil before any blow drying"
    ],
    recommendedProductIds: ["olaplex-no3", "loreal-absolut-repair", "moroccanoil-treatment-oil"],
    proQuote: "Bleached hair requires molecular bond rebuilding rather than just heavy silicones. Focus on relinking disulfide bonds first!"
  },
  {
    id: "humidity-frizz-flyaways",
    category: "hair",
    concernName: "Tropical Humidity & Frizz Control",
    symptoms: [
      "Hair swelling immediately upon stepping outdoors",
      "Unruly halo flyaways around crown",
      "Coarse rough touch lacking shine"
    ],
    rootCauses: [
      "Porous cuticles absorbing excess water vapor from humid air",
      "Lack of natural lipid barrier sealing the hair shaft",
      "Over-washing with harsh drying sulfates"
    ],
    salonProtocol: [
      "Phase 1: Keratin smoothening with heat-activated titanium plates",
      "Phase 2: Hydrating lipid mask leave-in for 5-10 minutes",
      "Phase 3: Anti-humidity oil barrier application"
    ],
    recommendedProductIds: ["wella-fusion-mask", "ikonic-pro-straightener", "kerastase-elixir-ultime"],
    proQuote: "To beat Indian humidity, lock in inner moisture first with a silk-amino mask, then seal cuticles with cold-pressed argan oil."
  },
  {
    id: "hyperpigmentation-bridal-dullness",
    category: "skin",
    concernName: "Bridal Hyperpigmentation & Lack of Glow",
    symptoms: [
      "Uneven patchy skin tone on cheeks and forehead",
      "Post-acne dark marks that linger for months",
      "Dull fatigued complexion under lighting"
    ],
    rootCauses: [
      "Melanin overproduction triggered by UV exposure without SPF",
      "Sluggish cellular turnover and dead stratum corneum buildup",
      "Environmental oxidative stress"
    ],
    salonProtocol: [
      "Phase 1: European 10-step oxygenating facial detox",
      "Phase 2: Daily 10% Niacinamide serum application to inhibit melanosome transfer",
      "Phase 3: Broad-spectrum hydration and SPF protection"
    ],
    recommendedProductIds: ["o3plus-bridal-facial-kit", "plum-niacinamide-serum", "cetaphil-gentle-cleanser"],
    proQuote: "Bridal radiance requires a 30-day preparation curve. Combine professional oxygen facials with daily Niacinamide for true glass skin."
  }
];
