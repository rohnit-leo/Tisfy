import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Health check route
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "TISFY SHOP Professional Marketplace" });
});

// AI Beauty Consultant Endpoint
app.post("/api/beauty-consultant", async (req, res) => {
  try {
    const { hairType, skinType, concerns, preferences, userQuery } = req.body;

    const prompt = `You are TISFY SHOP's Senior Master Beauty & Hair Specialist.
TISFY SHOP is India's leading luxury marketplace for 100% authentic professional salon products including Olaplex, L'Oréal Professionnel, Wella, Kerastase, Dyson, Matrix, Moroccanoil, Cetaphil, O3+, MAC, Ikonic, Wahl, etc.

Analyze the user's profile and construct a high-performance, salon-grade bespoke beauty routine:
- Hair Type: ${hairType || "Not specified"}
- Skin Type: ${skinType || "Not specified"}
- Key Concerns: ${Array.isArray(concerns) ? concerns.join(", ") : concerns || "General maintenance"}
- Specific Preferences: ${preferences || "Salon-grade, high performance"}
- User Question/Notes: ${userQuery || "Recommend an complete routine"}

Respond in valid JSON matching this schema:
{
  "diagnosis": "Professional assessment of hair/skin condition and root causes.",
  "primaryGoal": "Clear description of target aesthetic/health outcome.",
  "morningRoutine": [
    {
      "step": 1,
      "category": "Cleanse / Prep",
      "action": "Product step description",
      "recommendedProduct": "Exact or ideal brand product (e.g. Olaplex No.4 Bond Maintenance Shampoo)",
      "proTip": "Salon application technique tip"
    }
  ],
  "nightRoutine": [
    {
      "step": 1,
      "category": "Treat / Restore",
      "action": "Night treatment step",
      "recommendedProduct": "Product name (e.g. Olaplex No.3 Hair Perfector)",
      "proTip": "Pro tip for overnight absorption"
    }
  ],
  "weeklySpecial": {
    "treatment": "Deep intensive mask or chemical peel recommendation",
    "frequency": "e.g. 1-2 times per week",
    "proAdvice": "Master stylist advisory note"
  },
  "keyIngredientsToSeek": ["Ingredient 1", "Ingredient 2", "Ingredient 3"],
  "ingredientsToAvoid": ["Avoid 1", "Avoid 2"]
}`;

    if (!process.env.GEMINI_API_KEY) {
      // Fallback structured response if key is not configured in local testing
      return res.json({
        diagnosis: `Professional evaluation for ${hairType || 'Hair'} & ${skinType || 'Skin'} with primary focus on ${Array.isArray(concerns) ? concerns.join(', ') : 'overall health'}.`,
        primaryGoal: "Rebuild structural bond strength, optimize moisture retention, and impart high-gloss salon radiance.",
        morningRoutine: [
          {
            step: 1,
            category: "Gentle Cleanse",
            recommendedProduct: "L'Oréal Professionnel Absolut Repair Molecular Shampoo",
            action: "Wash gently with lukewarm water focusing on scalp and root area.",
            proTip: "Emulsify shampoo between palms with warm water before applying to scalp for dense lather."
          },
          {
            step: 2,
            category: "Bond Repair & Hydrate",
            recommendedProduct: "Olaplex No.5 Bond Maintenance Conditioner",
            action: "Apply from mid-lengths to ends, let sit for 3 minutes.",
            proTip: "Comb through with a wide-tooth comb before rinsing to ensure uniform strand coating."
          },
          {
            step: 3,
            category: "Heat Defense & Shield",
            recommendedProduct: "Moroccanoil Treatment Original Hair Oil",
            action: "Apply 1-2 pumps to damp towel-dried hair before heat styling.",
            proTip: "Focus application on porous ends to seal split ends and reduce blow-dry time."
          }
        ],
        nightRoutine: [
          {
            step: 1,
            category: "Intensive Overnight Repair",
            recommendedProduct: "Olaplex No.3 Hair Perfector Bond Building Treatment",
            action: "Saturate damp hair before sleeping or 20 mins before shower.",
            proTip: "Use once weekly for severely damaged or color-treated hair to relink broken disulfide bonds."
          }
        ],
        weeklySpecial: {
          treatment: "Wella Professionals Fusion Intense Repair Mask",
          frequency: "Once every 7 days",
          proAdvice: "Wrap hair in a warm micro-fiber towel while mask is applied to open hair cuticles for maximum amino acid penetration."
        },
        keyIngredientsToSeek: ["Bis-Aminopropyl Diglycol Dimaleate", "Argan Oil", "Hydrated Keratin", "Peptide Complex"],
        ingredientsToAvoid: ["Harsh Sulfates (SLS)", "Drying Denatured Alcohol"]
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            primaryGoal: { type: Type.STRING },
            morningRoutine: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.INTEGER },
                  category: { type: Type.STRING },
                  action: { type: Type.STRING },
                  recommendedProduct: { type: Type.STRING },
                  proTip: { type: Type.STRING },
                },
              },
            },
            nightRoutine: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.INTEGER },
                  category: { type: Type.STRING },
                  action: { type: Type.STRING },
                  recommendedProduct: { type: Type.STRING },
                  proTip: { type: Type.STRING },
                },
              },
            },
            weeklySpecial: {
              type: Type.OBJECT,
              properties: {
                treatment: { type: Type.STRING },
                frequency: { type: Type.STRING },
                proAdvice: { type: Type.STRING },
              },
            },
            keyIngredientsToSeek: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            ingredientsToAvoid: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Gemini Beauty Consultation error:", error);
    res.status(500).json({
      error: "Unable to generate personalized consultation at this moment.",
      details: error?.message,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[TISFY SHOP Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
