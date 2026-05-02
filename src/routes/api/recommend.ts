import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { getRecommendations } from "@/lib/recommendations";

const Schema = z.object({
  crop: z.string().trim().min(1).max(100),
  soil: z.string().trim().min(1).max(100),
  weather: z.enum(["low_rain", "normal", "humid"]),
});

export const Route = createFileRoute("/api/recommend")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }
        const parsed = Schema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Invalid input", issues: parsed.error.flatten() },
            { status: 400 },
          );
        }
        const recommendations = getRecommendations(parsed.data);
        return Response.json({ recommendations });
      },
    },
  },
});
