import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  boolean,
  bigint,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  department: varchar("department", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const courses = mysqlTable("courses", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  code: varchar("code", { length: 50 }).notNull().unique(),
  facultyId: bigint("facultyId", { mode: "number", unsigned: true }).notNull(),
  thumbnail: varchar("thumbnail", { length: 500 }),
  status: mysqlEnum("status", ["draft", "published", "archived"]).default("draft"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Course = typeof courses.$inferSelect;

export const lectures = mysqlTable("lectures", {
  id: serial("id").primaryKey(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  unit: varchar("unit", { length: 100 }).notNull(),
  videoUrl: varchar("videoUrl", { length: 500 }),
  thumbnail: varchar("thumbnail", { length: 500 }),
  duration: int("duration"),
  status: mysqlEnum("status", ["draft", "published"]).default("draft"),
  viewCount: int("viewCount").default(0),
  downloadCount: int("downloadCount").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Lecture = typeof lectures.$inferSelect;

export const notes = mysqlTable("notes", {
  id: serial("id").primaryKey(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }).notNull(),
  lectureId: bigint("lectureId", { mode: "number", unsigned: true }),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  pdfUrl: varchar("pdfUrl", { length: 500 }).notNull(),
  unit: varchar("unit", { length: 100 }).notNull(),
  downloadCount: int("downloadCount").default(0),
  tags: varchar("tags", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Note = typeof notes.$inferSelect;

export const enrollments = mysqlTable("enrollments", {
  id: serial("id").primaryKey(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }).notNull(),
  progress: int("progress").default(0),
  enrolledAt: timestamp("enrolledAt").defaultNow().notNull(),
});

export type Enrollment = typeof enrollments.$inferSelect;

export const progress = mysqlTable("progress", {
  id: serial("id").primaryKey(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  lectureId: bigint("lectureId", { mode: "number", unsigned: true }).notNull(),
  watchTime: int("watchTime").default(0),
  completed: boolean("completed").default(false),
  lastPosition: int("lastPosition").default(0),
  completedAt: timestamp("completedAt"),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export type Progress = typeof progress.$inferSelect;

export const bookmarks = mysqlTable("bookmarks", {
  id: serial("id").primaryKey(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  lectureId: bigint("lectureId", { mode: "number", unsigned: true }).notNull(),
  timestamp: int("timestamp").notNull(),
  label: varchar("label", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Bookmark = typeof bookmarks.$inferSelect;

export const announcements = mysqlTable("announcements", {
  id: serial("id").primaryKey(),
  facultyId: bigint("facultyId", { mode: "number", unsigned: true }).notNull(),
  courseId: bigint("courseId", { mode: "number", unsigned: true }),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  type: mysqlEnum("type", ["general", "lecture", "assignment", "urgent"]).default("general"),
  scheduledAt: timestamp("scheduledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Announcement = typeof announcements.$inferSelect;

export const announcementReads = mysqlTable("announcementReads", {
  id: serial("id").primaryKey(),
  announcementId: bigint("announcementId", { mode: "number", unsigned: true }).notNull(),
  studentId: bigint("studentId", { mode: "number", unsigned: true }).notNull(),
  readAt: timestamp("readAt").defaultNow().notNull(),
});

export type AnnouncementRead = typeof announcementReads.$inferSelect;

export const messages = mysqlTable("messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Message = typeof messages.$inferSelect;

export const contacts = mysqlTable("contacts", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["new", "read", "replied"]).default("new"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Contact = typeof contacts.$inferSelect;
