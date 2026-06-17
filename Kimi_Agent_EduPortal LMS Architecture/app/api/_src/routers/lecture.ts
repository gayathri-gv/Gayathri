import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { createRouter, publicQuery, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { lectures, progress } from "../../../db/schema";

export const lectureRouter = createRouter({
  listByCourse: publicQuery
    .input(z.object({ courseId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const courseLectures = await db
        .select()
        .from(lectures)
        .where(
          and(
            eq(lectures.courseId, input.courseId),
            eq(lectures.status, "published")
          )
        )
        .orderBy(lectures.unit, lectures.createdAt);
      return courseLectures;
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [lecture] = await db
        .select()
        .from(lectures)
        .where(eq(lectures.id, input.id))
        .limit(1);
      return lecture ?? null;
    }),

  create: authedQuery
    .input(
      z.object({
        courseId: z.number(),
        title: z.string().min(1),
        description: z.string().optional(),
        unit: z.string().min(1),
        videoUrl: z.string().optional(),
        thumbnail: z.string().optional(),
        duration: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const [lecture] = await db.insert(lectures).values({
        ...input,
        status: "published",
      });
      return lecture;
    }),

  update: authedQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        description: z.string().optional(),
        unit: z.string().optional(),
        videoUrl: z.string().optional(),
        thumbnail: z.string().optional(),
        duration: z.number().optional(),
        status: z.enum(["draft", "published"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(lectures).set(data).where(eq(lectures.id, id));
      return { success: true };
    }),

  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(lectures).where(eq(lectures.id, input.id));
      return { success: true };
    }),

  recordView: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const [lecture] = await db
        .select({ viewCount: lectures.viewCount })
        .from(lectures)
        .where(eq(lectures.id, input.id))
        .limit(1);
      if (lecture) {
        await db
          .update(lectures)
          .set({ viewCount: (lecture.viewCount ?? 0) + 1 })
          .where(eq(lectures.id, input.id));
      }
      return { success: true };
    }),

  markComplete: authedQuery
    .input(z.object({ lectureId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const [existing] = await db
        .select()
        .from(progress)
        .where(
          and(
            eq(progress.studentId, ctx.user.id),
            eq(progress.lectureId, input.lectureId)
          )
        )
        .limit(1);

      if (existing) {
        await db
          .update(progress)
          .set({ completed: true, completedAt: new Date() })
          .where(eq(progress.id, existing.id));
      } else {
        await db.insert(progress).values({
          studentId: ctx.user.id,
          lectureId: input.lectureId,
          completed: true,
          completedAt: new Date(),
          watchTime: 0,
          lastPosition: 0,
        });
      }
      return { success: true };
    }),

  myProgress: authedQuery
    .input(z.object({ lectureId: z.number() }))
    .query(async ({ input, ctx }) => {
      const db = getDb();
      const [prog] = await db
        .select()
        .from(progress)
        .where(
          and(
            eq(progress.studentId, ctx.user.id),
            eq(progress.lectureId, input.lectureId)
          )
        )
        .limit(1);
      return prog ?? null;
    }),
});
