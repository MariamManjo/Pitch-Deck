import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client lazily to avoid immediate failure if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API endpoint to generate a Startup Pitch Deck draft using Gemini 3.5 Flash
app.post("/api/generate-deck", async (req, res) => {
  try {
    const { startupName, companyIdea, sector, language } = req.body;

    if (!companyIdea) {
      res.status(400).json({ error: "Company idea description is required" });
      return;
    }

    const ai = getGeminiClient();

    const systemInstruction = 
      "You are a professional Startup Incubator director and Pitch Deck consultant. " +
      "Your goal is to transform the user's raw startup idea into a comprehensive, highly winning, and visually structured 14-slide pitch deck blueprint. " +
      "The result MUST align perfectly with the Georgian Startup pitch guidelines from top-tier accelerators (such as 500 Georgia, Georgia's Innovation and Technology Agency - GITA, AXIN, etc.). " +
      "Format the output completely in the requested language (Georgian primary, but you can include common English startup terminology when helpful in Georgian transliteration). " +
      "Focus on extremely high impact, high-quality copy, 'less text + major impact'. Use professional, concise, punchy startup phrases.";

    const prompt = `
      Please act as a startup pitch deck coach.
      Generate a winning pitch deck outline for this startup:
      - Startup Name: ${startupName || "Unnamed Startup"}
      - Sector/Industry: ${sector || "Tech Startup"}
      - Raw Idea / Description: ${companyIdea}
      
      Requirements for each slide content:
      1. startupName: Tailor and maximize the startup name for the market.
      2. tagline: A punchy 4-5 word slogan or explanation (e.g., "საკვების მიწოდების ჭკვიანი პლატფორმა").
      3. hook: A 20-second storytelling hook in 1-2 powerful sentences to grab investor attention immediately.
      4. problemPoints: Exactly 3 specific, painful user problems in Georgian, clear and concise.
      5. customerSegments: Exactly 3 customer segments (e.g. students, restaurants, digital nomads) with brief profiles.
      6. socialImpact: The social mission or impact of the startup in 1-2 points.
      7. solutionFeatures: Exactly 3 main app/service features that solve the problem.
      8. marketTam: A realistic sounding Total Addressable Market size (e.g. "$120M in Georgia/Region") with explanation.
      9. marketSam: A Serviceable Addressable Market (e.g. "$18M").
      10. marketSom: A Serviceable Obtainable Market (e.g. "$3.5M in year 1-2").
      11. marketGrowth: Brief description of the market trend/dynamics.
      12. revenueModel: Exactly 2 major monetization strategies with descriptions.
      13. revenueForecast: A simple 3-year projection description of growth.
      14. competitors: Exactly 3 competitors (direct/indirect in Georgia/region or global, e.g. Glovo, Wolt, manual processes) and their weak points.
      15. competitiveAdvantages: Exactly 3 differentiators indicating why this startup wins (the 'underguard advantage').
      16. milestones: Exactly 3 milestones representing progress (e.g. MVP ready, Facebook campaign, 20 shops on board).
      17. investmentAsk: Clear statement of the funds required (e.g. "$100,000 for 12 months runway to hit 10k users").
      18. investmentAllocation: Exactly 3 category-percentage splits (e.g. "40% R&D & Engineering", "35% Marketing/Sales", "25% Operations").
      19. teamMembers: Exactly 3 role profiles (e.g. "გიორგი მახარაძე - Co-founder & CEO (ყოფილი Glovo Product Lead)", "ანა ლომიძე - Co-founder & CTO (ექს-Google, Fullstack)", "ლაშა ჩიქოვანი - Co-founder & CMO (Growth Expert)") with realistic startup achievements.
      20. closingCta: Inspiring closing call to action (e.g., "შემოგვიერთდით მომავლის შექმნაში!").
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "startupName",
            "tagline",
            "hook",
            "problemPoints",
            "customerSegments",
            "socialImpact",
            "solutionFeatures",
            "marketTam",
            "marketSam",
            "marketSom",
            "marketGrowth",
            "revenueModel",
            "revenueForecast",
            "competitors",
            "competitiveAdvantages",
            "milestones",
            "investmentAsk",
            "investmentAllocation",
            "teamMembers",
            "closingCta"
          ],
          properties: {
            startupName: { type: Type.STRING, description: "Pitch deck company name" },
            tagline: { type: Type.STRING, description: "4-5 word startup tagline/explanation" },
            hook: { type: Type.STRING, description: "20-second opening statement/story to grab interest" },
            problemPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 specific problem points"
            },
            customerSegments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["segment", "description"],
                properties: {
                  segment: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              },
              description: "List of 3 customer segments"
            },
            socialImpact: { type: Type.STRING, description: "Social mission or community value proposed" },
            solutionFeatures: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["feature", "description"],
                properties: {
                  feature: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              },
              description: "Exactly 3 key solution features"
            },
            marketTam: { type: Type.STRING, description: "Total Addressable Market" },
            marketSam: { type: Type.STRING, description: "Serviceable Addressable Market" },
            marketSom: { type: Type.STRING, description: "Serviceable Obtainable Market" },
            marketGrowth: { type: Type.STRING, description: "Market dynamics/growth percentage" },
            revenueModel: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["channel", "description"],
                properties: {
                  channel: { type: Type.STRING, description: "E.g. Subscription, Commission, Ads" },
                  description: { type: Type.STRING, description: "How is it monetized specifically" }
                }
              },
              description: "Exactly 2 monetization streams"
            },
            revenueForecast: { type: Type.STRING, description: "3-year high level projections text" },
            competitors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "weakness"],
                properties: {
                  name: { type: Type.STRING },
                  weakness: { type: Type.STRING }
                }
              },
              description: "Exactly 3 competitors and their weaknesses"
            },
            competitiveAdvantages: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 3 points of unfair edge/differentiators"
            },
            milestones: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 3 progressive traction parameters/achievements"
            },
            investmentAsk: { type: Type.STRING, description: "Fund request statement" },
            investmentAllocation: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["category", "percentage"],
                properties: {
                  category: { type: Type.STRING, description: "Expense item" },
                  percentage: { type: Type.INTEGER, description: "Percentage value e.g. 40" }
                }
              },
              description: "Breakdown of funds allocation to dynamic categories"
            },
            teamMembers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "role", "avatarType", "bio"],
                properties: {
                  name: { type: Type.STRING },
                  role: { type: Type.STRING },
                  avatarType: { type: Type.STRING, description: "E.g. CEO, CTO, CMO" },
                  bio: { type: Type.STRING }
                }
              },
              description: "Exactly 3 founders with names, roles and credible details"
            },
            closingCta: { type: Type.STRING, description: "Last slides closing call-to-action phrase" }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini API");
    }

    const deckData = JSON.parse(text.trim());
    res.json(deckData);
  } catch (error: any) {
    console.error("Error generating pitch deck blueprint:", error);
    res.status(500).json({
      error: "Failed to generate pitch deck setup.",
      details: error?.message || String(error),
    });
  }
});

// Configure Vite middleware in development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer();
