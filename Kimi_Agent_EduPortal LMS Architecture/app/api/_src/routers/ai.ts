import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { env } from "../lib/env";

export const aiRouter = createRouter({
  chat: publicQuery
    .input(
      z.object({
        message: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      const backendUrl = env.aiBackendUrl;
      try {
        const response = await fetch(`${backendUrl}/query`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: input.message,
            relevance_threshold: 0.7,
          }),
        });

        if (!response.ok) {
          const errText = await response.text();
          console.error("FastAPI error response:", errText);
          return {
            response: "The AI Study Assistant encountered an error. Please verify the Gemini API key and backend configuration.",
          };
        }

        const data = (await response.json()) as { response: string };
        return {
          response: data.response,
        };
      } catch (error) {
        console.error("Failed to connect to FastAPI backend:", error);
        return {
          response: `The AI Study Assistant backend is offline. Please make sure the Python FastAPI server is running on ${backendUrl}.`,
        };
      }
    }),
});
