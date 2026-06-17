import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";

export const aiRouter = createRouter({
  chat: publicQuery
    .input(
      z.object({
        message: z.string().min(1),
      })
    )
    .mutation(async () => {
      const responses = [
        "That's a great question! In computer science, this relates to algorithmic thinking and problem decomposition. Let me break it down for you.",
        "I can help with that! This concept is fundamental to understanding data structures. Think of it like organizing a library - you need a system.",
        "Absolutely! When we look at this from a software engineering perspective, we need to consider time complexity, space complexity, and maintainability.",
        "Great question! This is a core concept in modern web development. The key principles involve modularity, reusability, and clean architecture.",
        "I see what you're asking! In database design, this relates to normalization and query optimization. Let me explain the best practices.",
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      return {
        response: `${randomResponse}\n\nTo learn more about this topic, I recommend checking the related lectures in your course materials. The video lectures on this subject provide excellent visual explanations with practical examples.`,
      };
    }),
});
