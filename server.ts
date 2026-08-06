import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Gemini AI Assistant endpoint
  app.post("/api/ai/assistant", async (req, res) => {
    try {
      const { prompt, context, pageType } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // Fallback intelligent response when API key is not configured
        return res.json({
          text: `Here is a structured draft for "${prompt}":\n\n1. **Key Objective**: Streamline initiative tracking and workspace collaboration.\n2. **Action Items**:\n   - Review quarterly deliverables and milestone metrics\n   - Assign priority status and timelines to core team leads\n   - Document progress in Acme Workspace\n\n*Tip: Connect your Gemini API Key in AI Studio settings for live customized generative responses!*`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are the Acme Workspace AI Assistant, built to help users summarize documents, draft project plans, suggest meeting agendas, refine wiki pages, and write clear markdown content. Be direct, helpful, and concise. Formatted in clear markdown with bullet points and bold headers.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            role: "user",
            parts: [
              { text: systemInstruction },
              { text: `Context: ${context || 'Acme Workspace'}\nPage Type: ${pageType || 'Document'}\nUser Request: ${prompt}` }
            ]
          }
        ]
      });

      return res.json({ text: response.text || "No response generated." });
    } catch (err: any) {
      console.error("AI Assistant Error:", err);
      return res.status(500).json({
        error: "Failed to query Gemini AI",
        message: err.message || "An unexpected error occurred"
      });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
