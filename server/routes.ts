import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertFavoriteSchema, insertNoteSchema } from "@shared/schema";
import { z } from "zod";
import OpenAI from "openai";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);

  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Favorites API
  app.get("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const favorites = await storage.getFavorites(userId);
      res.json(favorites);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  app.get("/api/favorites/:projectSlug", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { projectSlug } = req.params;
      const isFavorite = await storage.isFavorite(userId, projectSlug);
      res.json({ isFavorite });
    } catch (error) {
      console.error("Error checking favorite:", error);
      res.status(500).json({ message: "Failed to check favorite status" });
    }
  });

  app.post("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { projectSlug } = req.body;
      
      const existing = await storage.isFavorite(userId, projectSlug);
      if (existing) {
        return res.status(400).json({ message: "Already favorited" });
      }
      
      const favorite = await storage.addFavorite({ userId, projectSlug });
      res.json(favorite);
    } catch (error) {
      console.error("Error adding favorite:", error);
      res.status(500).json({ message: "Failed to add favorite" });
    }
  });

  app.delete("/api/favorites/:projectSlug", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { projectSlug } = req.params;
      await storage.removeFavorite(userId, projectSlug);
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing favorite:", error);
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  // Notes API
  app.get("/api/notes", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const notes = await storage.getNotes(userId);
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ message: "Failed to fetch notes" });
    }
  });

  app.get("/api/notes/:projectSlug", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { projectSlug } = req.params;
      const note = await storage.getNote(userId, projectSlug);
      res.json(note || null);
    } catch (error) {
      console.error("Error fetching note:", error);
      res.status(500).json({ message: "Failed to fetch note" });
    }
  });

  app.post("/api/notes", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { projectSlug, content } = req.body;
      
      if (!projectSlug || !content) {
        return res.status(400).json({ message: "projectSlug and content are required" });
      }
      
      const note = await storage.upsertNote({ userId, projectSlug, content });
      res.json(note);
    } catch (error) {
      console.error("Error saving note:", error);
      res.status(500).json({ message: "Failed to save note" });
    }
  });

  app.delete("/api/notes/:projectSlug", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { projectSlug } = req.params;
      await storage.deleteNote(userId, projectSlug);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting note:", error);
      res.status(500).json({ message: "Failed to delete note" });
    }
  });

  // Instagram Description Templates API
  const instagramRequestSchema = z.object({
    projectTitle: z.string().min(1, "projectTitle is required"),
    projectSubtitle: z.string().optional(),
    projectDescription: z.string().min(1, "projectDescription is required"),
    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    benefits: z.array(z.string()).optional(),
    stats: z.record(z.unknown()).optional(),
  });

  app.post("/api/generate-instagram", isAuthenticated, async (req: any, res) => {
    try {
      // Validate request body with Zod
      const parseResult = instagramRequestSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          message: "Invalid request body",
          errors: parseResult.error.flatten().fieldErrors 
        });
      }
      
      const { projectTitle, projectSubtitle, projectDescription, category, tags, benefits, stats } = parseResult.data;

      // Check if OpenAI integration is configured
      if (!process.env.AI_INTEGRATIONS_OPENAI_API_KEY || !process.env.AI_INTEGRATIONS_OPENAI_BASE_URL) {
        return res.status(503).json({ 
          message: "AI service is not configured. Please set up OpenAI integration." 
        });
      }

      const openai = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
      });

      const prompt = `Eres un experto en marketing digital y copywriting para Instagram. Genera 3 descripciones diferentes para un post de Instagram que promocione un servicio de automatización.

INFORMACIÓN DEL PROYECTO:
- Nombre: ${projectTitle}
- Subtítulo: ${projectSubtitle || ""}
- Descripción: ${projectDescription}
- Categoría: ${category || "Automatización"}
- Tags: ${tags?.join(", ") || ""}
- Beneficios: ${benefits?.join(". ") || ""}
- Estadísticas destacadas: ${stats ? JSON.stringify(stats) : ""}

REQUISITOS:
1. Cada descripción debe tener máximo 2200 caracteres (límite de Instagram)
2. Incluir emojis relevantes
3. Incluir 5-10 hashtags relevantes al final
4. Tono profesional pero cercano
5. Incluir un CTA (llamada a la acción) claro
6. Destacar los beneficios y resultados

FORMATOS REQUERIDOS (genera uno de cada tipo):
1. FORMATO EDUCATIVO: Comienza con un problema/pregunta, explica la solución, CTA
2. FORMATO TESTIMONIAL: Simula resultados impresionantes con números, caso de éxito
3. FORMATO DIRECTO: Beneficios claros, oferta directa, urgencia

Responde SOLO con un JSON válido con esta estructura exacta:
{
  "templates": [
    {
      "type": "educativo",
      "title": "Título corto descriptivo",
      "content": "El contenido completo del post"
    },
    {
      "type": "testimonial", 
      "title": "Título corto descriptivo",
      "content": "El contenido completo del post"
    },
    {
      "type": "directo",
      "title": "Título corto descriptivo",
      "content": "El contenido completo del post"
    }
  ]
}`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Eres un experto en marketing digital especializado en contenido para Instagram. Siempre respondes con JSON válido."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 2000,
      });

      const responseText = completion.choices[0]?.message?.content || "";
      
      // Parse JSON from response - handle code fences and various formats
      let templates;
      try {
        // Remove code fences if present (```json or ``` blocks)
        let cleanedResponse = responseText
          .replace(/```json\s*/gi, "")
          .replace(/```\s*/g, "")
          .trim();
        
        // Try to extract JSON object from the response
        const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          
          // Validate the structure
          if (!parsed.templates || !Array.isArray(parsed.templates)) {
            throw new Error("Invalid template structure: missing templates array");
          }
          
          // Validate each template
          templates = {
            templates: parsed.templates.map((t: any, i: number) => ({
              type: t.type || ["educativo", "testimonial", "directo"][i] || "directo",
              title: t.title || `Template ${i + 1}`,
              content: t.content || ""
            }))
          };
        } else {
          throw new Error("No JSON found in response");
        }
      } catch (parseError) {
        console.error("Error parsing AI response:", parseError, "Raw:", responseText);
        return res.status(500).json({ 
          message: "Failed to parse AI response. Please try again.",
        });
      }

      res.json(templates);
    } catch (error) {
      console.error("Error generating Instagram description:", error);
      res.status(500).json({ message: "Failed to generate Instagram description" });
    }
  });

  return httpServer;
}
