import { z } from "zod";
import { eq, and, desc } from "drizzle-orm";
import { createRouter, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { bookmarks, lectures, courses } from "../../../db/schema";

export const bookmarkRouter = createRouter({
  list: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userBookmarks = await db
      .select({
        id: bookmarks.id,
        lectureId: bookmarks.lectureId,
        timestamp: bookmarks.timestamp,
        label: bookmarks.label,
        createdAt: bookmarks.createdAt,
        lectureTitle: lectures.title,
        courseTitle: courses.title,
      })
      .from(bookmarks)
      .innerJoin(lectures, eq(bookmarks.lectureId, lectures.id))
      .innerJoin(courses, eq(lectures.courseId, courses.id))
      .where(eq(bookmarks.studentId, ctx.user.id))
      .orderBy(desc(bookmarks.createdAt));
    return userBookmarks;
  }),

  create: authedQuery
    .input(
      z.object({
        lectureId: z.number(),
        timestamp: z.number(),
        label: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const [bookmark] = await db.insert(bookmarks).values({
        studentId: ctx.user.id,
        ...input,
      });
      return bookmark;
    }),

  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      await db
        .delete(bookmarks)
        .where(
          and(eq(bookmarks.id, input.id), eq(bookmarks.studentId, ctx.user.id))
        );
      return { success: true };
    }),
});
