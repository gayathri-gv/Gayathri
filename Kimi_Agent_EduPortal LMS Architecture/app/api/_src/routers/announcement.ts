import { z } from "zod";
import { eq, and, desc } from "drizzle-orm";
import { createRouter, publicQuery, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { announcements, announcementReads, users, courses } from "../../../db/schema";

export const announcementRouter = createRouter({
  list: publicQuery
    .input(z.object({ courseId: z.number().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      let query = db
        .select({
          id: announcements.id,
          title: announcements.title,
          content: announcements.content,
          type: announcements.type,
          courseId: announcements.courseId,
          courseTitle: courses.title,
          facultyName: users.name,
          createdAt: announcements.createdAt,
        })
        .from(announcements)
        .leftJoin(users, eq(announcements.facultyId, users.id))
        .leftJoin(courses, eq(announcements.courseId, courses.id));

      if (input?.courseId) {
        query = query.where(eq(announcements.courseId, input.courseId)) as typeof query;
      }

      const result = await query.orderBy(desc(announcements.createdAt));
      return result;
    }),

  create: authedQuery
    .input(
      z.object({
        courseId: z.number().optional(),
        title: z.string().min(1),
        content: z.string().min(1),
        type: z.enum(["general", "lecture", "assignment", "urgent"]).default("general"),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const [announcement] = await db.insert(announcements).values({
        facultyId: ctx.user.id,
        ...input,
      });
      return announcement;
    }),

  update: authedQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        content: z.string().optional(),
        type: z.enum(["general", "lecture", "assignment", "urgent"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(announcements).set(data).where(eq(announcements.id, id));
      return { success: true };
    }),

  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(announcements).where(eq(announcements.id, input.id));
      return { success: true };
    }),

  markRead: authedQuery
    .input(z.object({ announcementId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const [existing] = await db
        .select()
        .from(announcementReads)
        .where(
          and(
            eq(announcementReads.announcementId, input.announcementId),
            eq(announcementReads.studentId, ctx.user.id)
          )
        )
        .limit(1);

      if (!existing) {
        await db.insert(announcementReads).values({
          announcementId: input.announcementId,
          studentId: ctx.user.id,
        });
      }
      return { success: true };
    }),

  myAnnouncements: authedQuery.query(async () => {
    const db = getDb();
    const allAnnouncements = await db
      .select({
        id: announcements.id,
        title: announcements.title,
        content: announcements.content,
        type: announcements.type,
        courseTitle: courses.title,
        facultyName: users.name,
        createdAt: announcements.createdAt,
      })
      .from(announcements)
      .leftJoin(users, eq(announcements.facultyId, users.id))
      .leftJoin(courses, eq(announcements.courseId, courses.id))
      .orderBy(desc(announcements.createdAt))
      .limit(20);

    return allAnnouncements;
  }),

  unreadCount: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const readIds = await db
      .select({ announcementId: announcementReads.announcementId })
      .from(announcementReads)
      .where(eq(announcementReads.studentId, ctx.user.id));

    const readIdSet = new Set(readIds.map((r) => r.announcementId));

    const allAnnouncements = await db
      .select({ id: announcements.id })
      .from(announcements);

    const unreadCount = allAnnouncements.filter(
      (a) => !readIdSet.has(a.id)
    ).length;

    return unreadCount;
  }),
});
