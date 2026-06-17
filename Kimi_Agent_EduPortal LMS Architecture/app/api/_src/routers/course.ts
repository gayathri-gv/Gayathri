import { z } from "zod";
import { eq, and, desc, sql } from "drizzle-orm";
import { createRouter, publicQuery, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { courses, lectures, enrollments, users } from "../../../db/schema";

export const courseRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    const allCourses = await db
      .select({
        id: courses.id,
        title: courses.title,
        description: courses.description,
        code: courses.code,
        thumbnail: courses.thumbnail,
        status: courses.status,
        facultyId: courses.facultyId,
        facultyName: users.name,
        createdAt: courses.createdAt,
      })
      .from(courses)
      .leftJoin(users, eq(courses.facultyId, users.id))
      .where(eq(courses.status, "published"))
      .orderBy(desc(courses.createdAt));
    return allCourses;
  }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [course] = await db
        .select()
        .from(courses)
        .where(eq(courses.id, input.id))
        .limit(1);
      if (!course) return null;

      const courseLectures = await db
        .select()
        .from(lectures)
        .where(eq(lectures.courseId, input.id))
        .orderBy(lectures.unit, lectures.createdAt);

      const [faculty] = await db
        .select({ name: users.name, avatar: users.avatar })
        .from(users)
        .where(eq(users.id, course.facultyId))
        .limit(1);

      return { ...course, lectures: courseLectures, faculty };
    }),

  create: authedQuery
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        code: z.string().min(1),
        thumbnail: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const [course] = await db.insert(courses).values({
        ...input,
        facultyId: ctx.user.id,
        status: "published",
      });
      return course;
    }),

  update: authedQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        description: z.string().optional(),
        thumbnail: z.string().optional(),
        status: z.enum(["draft", "published", "archived"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(courses).set(data).where(eq(courses.id, id));
      return { success: true };
    }),

  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(courses).where(eq(courses.id, input.id));
      return { success: true };
    }),

  enroll: authedQuery
    .input(z.object({ courseId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const [existing] = await db
        .select()
        .from(enrollments)
        .where(
          and(
            eq(enrollments.studentId, ctx.user.id),
            eq(enrollments.courseId, input.courseId)
          )
        )
        .limit(1);

      if (existing) return { success: true, alreadyEnrolled: true };

      await db.insert(enrollments).values({
        studentId: ctx.user.id,
        courseId: input.courseId,
        progress: 0,
      });
      return { success: true };
    }),

  myCourses: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const myEnrollments = await db
      .select({
        id: courses.id,
        title: courses.title,
        description: courses.description,
        code: courses.code,
        thumbnail: courses.thumbnail,
        progress: enrollments.progress,
        enrolledAt: enrollments.enrolledAt,
        facultyName: users.name,
      })
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .leftJoin(users, eq(courses.facultyId, users.id))
      .where(eq(enrollments.studentId, ctx.user.id))
      .orderBy(desc(enrollments.enrolledAt));
    return myEnrollments;
  }),

  facultyCourses: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const myCourses = await db
      .select({
        id: courses.id,
        title: courses.title,
        description: courses.description,
        code: courses.code,
        thumbnail: courses.thumbnail,
        status: courses.status,
        createdAt: courses.createdAt,
        lectureCount: sql<number>`count(${lectures.id})`,
      })
      .from(courses)
      .leftJoin(lectures, eq(courses.id, lectures.courseId))
      .where(eq(courses.facultyId, ctx.user.id))
      .groupBy(courses.id)
      .orderBy(desc(courses.createdAt));
    return myCourses;
  }),
});
