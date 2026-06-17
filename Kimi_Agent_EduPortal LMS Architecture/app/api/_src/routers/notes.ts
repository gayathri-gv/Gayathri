import { z } from "zod";
import { eq, desc } from "drizzle-orm";
import { createRouter, publicQuery, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { notes } from "../../../db/schema";

export const notesRouter = createRouter({
  listByCourse: publicQuery
    .input(z.object({ courseId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const courseNotes = await db
        .select()
        .from(notes)
        .where(eq(notes.courseId, input.courseId))
        .orderBy(desc(notes.createdAt));
      return courseNotes;
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [note] = await db
        .select()
        .from(notes)
        .where(eq(notes.id, input.id))
        .limit(1);
      return note ?? null;
    }),

  create: authedQuery
    .input(
      z.object({
        courseId: z.number(),
        lectureId: z.number().optional(),
        title: z.string().min(1),
        description: z.string().optional(),
        pdfUrl: z.string().min(1),
        unit: z.string().min(1),
        tags: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const [note] = await db.insert(notes).values(input);
      return note;
    }),

  update: authedQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        description: z.string().optional(),
        pdfUrl: z.string().optional(),
        unit: z.string().optional(),
        tags: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(notes).set(data).where(eq(notes.id, id));
      return { success: true };
    }),

  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(notes).where(eq(notes.id, input.id));
      return { success: true };
    }),

  recordDownload: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const [note] = await db
        .select({ downloadCount: notes.downloadCount })
        .from(notes)
        .where(eq(notes.id, input.id))
        .limit(1);
      if (note) {
        await db
          .update(notes)
          .set({ downloadCount: (note.downloadCount ?? 0) + 1 })
          .where(eq(notes.id, input.id));
      }
      return { success: true };
    }),
});
