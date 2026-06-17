import { z } from "zod";
import { eq, and, sql, desc } from "drizzle-orm";
import { createRouter, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { progress, lectures, enrollments, courses } from "../../../db/schema";

export const progressRouter = createRouter({
  get: authedQuery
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

  update: authedQuery
    .input(
      z.object({
        lectureId: z.number(),
        watchTime: z.number().optional(),
        lastPosition: z.number().optional(),
        completed: z.boolean().optional(),
      })
    )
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
          .set({
            ...input,
            updatedAt: new Date(),
            completedAt: input.completed ? new Date() : existing.completedAt,
          })
          .where(eq(progress.id, existing.id));
      } else {
        await db.insert(progress).values({
          studentId: ctx.user.id,
          lectureId: input.lectureId,
          watchTime: input.watchTime ?? 0,
          lastPosition: input.lastPosition ?? 0,
          completed: input.completed ?? false,
          completedAt: input.completed ? new Date() : null,
        });
      }
      return { success: true };
    }),

  getCourseProgress: authedQuery
    .input(z.object({ courseId: z.number() }))
    .query(async ({ input, ctx }) => {
      const db = getDb();
      const courseLectures = await db
        .select()
        .from(lectures)
        .where(eq(lectures.courseId, input.courseId));

      const lectureIds = courseLectures.map((l) => l.id);
      if (lectureIds.length === 0) return { total: 0, completed: 0, percentage: 0 };

      const completedCount = await db
        .select({ count: sql<number>`count(*)` })
        .from(progress)
        .where(
          and(
            eq(progress.studentId, ctx.user.id),
            sql`${progress.lectureId} IN (${sql.join(lectureIds)})`,
            eq(progress.completed, true)
          )
        );

      const completed = completedCount[0]?.count ?? 0;
      const total = lectureIds.length;
      return {
        total,
        completed,
        percentage: Math.round((completed / total) * 100),
      };
    }),

  getStudentStats: authedQuery.query(async ({ ctx }) => {
    const db = getDb();

    const totalLectures = await db
      .select({ count: sql<number>`count(*)` })
      .from(progress)
      .where(eq(progress.studentId, ctx.user.id));

    const completedLectures = await db
      .select({ count: sql<number>`count(*)` })
      .from(progress)
      .where(
        and(eq(progress.studentId, ctx.user.id), eq(progress.completed, true))
      );

    const totalWatchTime = await db
      .select({ total: sql<number>`sum(${progress.watchTime})` })
      .from(progress)
      .where(eq(progress.studentId, ctx.user.id));

    const recentProgress = await db
      .select({
        updatedAt: progress.updatedAt,
        lectureTitle: lectures.title,
        courseTitle: courses.title,
        completed: progress.completed,
        watchTime: progress.watchTime,
      })
      .from(progress)
      .innerJoin(lectures, eq(progress.lectureId, lectures.id))
      .innerJoin(courses, eq(lectures.courseId, courses.id))
      .where(eq(progress.studentId, ctx.user.id))
      .orderBy(desc(progress.updatedAt))
      .limit(10);

    return {
      totalLectures: totalLectures[0]?.count ?? 0,
      completedLectures: completedLectures[0]?.count ?? 0,
      totalWatchTime: totalWatchTime[0]?.total ?? 0,
      recentActivity: recentProgress,
    };
  }),

  getFacultyAnalytics: authedQuery.query(async ({ ctx }) => {
    const db = getDb();

    const facultyCourses = await db
      .select({ id: courses.id })
      .from(courses)
      .where(eq(courses.facultyId, ctx.user.id));

    const courseIds = facultyCourses.map((c) => c.id);
    if (courseIds.length === 0) {
      return {
        totalViews: 0,
        totalLectures: 0,
        totalStudents: 0,
        avgCompletion: 0,
        topLectures: [],
      };
    }

    const courseLectures = await db
      .select()
      .from(lectures)
      .where(sql`${lectures.courseId} IN (${sql.join(courseIds)})`);

    const totalViews = courseLectures.reduce(
      (sum, l) => sum + (l.viewCount ?? 0),
      0
    );

    const totalStudents = await db
      .select({ count: sql<number>`count(distinct ${enrollments.studentId})` })
      .from(enrollments)
      .where(sql`${enrollments.courseId} IN (${sql.join(courseIds)})`);

    const topLectures = [...courseLectures]
      .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
      .slice(0, 5);

    return {
      totalViews,
      totalLectures: courseLectures.length,
      totalStudents: totalStudents[0]?.count ?? 0,
      avgCompletion: 0,
      topLectures,
    };
  }),
});
