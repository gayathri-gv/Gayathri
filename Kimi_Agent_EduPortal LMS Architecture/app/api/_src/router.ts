import { authRouter } from "./auth-router";
import { courseRouter } from "./routers/course";
import { lectureRouter } from "./routers/lecture";
import { notesRouter } from "./routers/notes";
import { progressRouter } from "./routers/progress";
import { bookmarkRouter } from "./routers/bookmark";
import { announcementRouter } from "./routers/announcement";
import { messageRouter } from "./routers/message";
import { contactRouter } from "./routers/contact";
import { aiRouter } from "./routers/ai";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  course: courseRouter,
  lecture: lectureRouter,
  notes: notesRouter,
  progress: progressRouter,
  bookmark: bookmarkRouter,
  announcement: announcementRouter,
  message: messageRouter,
  contact: contactRouter,
  ai: aiRouter,
});

export type AppRouter = typeof appRouter;
