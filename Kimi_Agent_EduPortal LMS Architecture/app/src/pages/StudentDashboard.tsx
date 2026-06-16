import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  Play,
  BookOpen,
  CheckCircle,
  Clock,
  TrendingUp,
  Zap,
  Bell,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: courses, isLoading: coursesLoading } = trpc.course.list.useQuery();
  const { data: announcements } = trpc.announcement.list.useQuery({});
  const { data: myCourses } = trpc.course.myCourses.useQuery(undefined, { retry: false });
  const { data: stats } = trpc.progress.getStudentStats.useQuery(undefined, { retry: false });

  const enrolledCourseIds = new Set(myCourses?.map((c) => c.id) ?? []);

  const quickStats = [
    {
      label: "Total Lectures",
      value: stats?.totalLectures ?? 0,
      icon: BookOpen,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Completed",
      value: stats?.completedLectures ?? 0,
      icon: CheckCircle,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Hours Watched",
      value: stats ? Math.round((stats.totalWatchTime ?? 0) / 3600) : 0,
      icon: Clock,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Current Streak",
      value: 12,
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="student" />
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">
            Welcome back, {user?.name?.split(" ")[0] ?? "Student"}!
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Here is what is happening with your learning journey.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg}`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#F8FAFC]">{stat.value}</p>
                <p className="mt-1 text-xs text-[#94A3B8]">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Recent Uploads */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">Available Courses</h2>
              <Button
                variant="ghost"
                size="sm"
                className="text-[#94A3B8] hover:text-[#F8FAFC]"
                onClick={() => navigate("/courses")}
              >
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {coursesLoading ? (
                [...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-20 w-full bg-[#111D32]" />
                ))
              ) : courses?.slice(0, 5).map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center gap-4 rounded-xl border border-[#1E293B] bg-[#0B1120] p-4 transition-all hover:border-[#3B82F6]"
                >
                  <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-lg">
                    <img
                      src={course.thumbnail ?? "/images/course-data-structures.jpg"}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="truncate text-sm font-medium text-[#F8FAFC]">{course.title}</h3>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">{course.code}</p>
                    <p className="mt-0.5 text-xs text-[#475569]">{course.facultyName ?? "Faculty"}</p>
                  </div>
                  {enrolledCourseIds.has(course.id) ? (
                    <div className="flex items-center gap-1 rounded-full bg-[#10B981]/10 px-3 py-1 text-xs text-[#10B981]">
                      <CheckCircle className="h-3 w-3" />
                      Enrolled
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                      onClick={() => navigate("/courses")}
                    >
                      <GraduationCap className="mr-1 h-3 w-3" />
                      Enroll
                    </Button>
                  )}
                </motion.div>
              ))}
            </div>

            {/* My Enrolled Courses */}
            {myCourses && myCourses.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 text-lg font-semibold text-[#F8FAFC]">My Learning Progress</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {myCourses.slice(0, 4).map((course, i) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={course.thumbnail ?? "/images/course-data-structures.jpg"}
                          alt={course.title}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="truncate text-sm font-medium text-[#F8FAFC]">{course.title}</h3>
                          <p className="text-xs text-[#475569]">{course.facultyName ?? "Faculty"}</p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-[#94A3B8]">Progress</span>
                          <span className="text-[#F8FAFC]">{course.progress ?? 0}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#111D32]">
                          <div
                            className="h-full rounded-full bg-[#0A3AEC] transition-all"
                            style={{ width: `${course.progress ?? 0}%` }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Announcements */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">Announcements</h2>
              <Bell className="h-4 w-4 text-[#94A3B8]" />
            </div>
            <div className="space-y-3">
              {announcements?.slice(0, 5).map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-lg border border-[#1E293B] bg-[#0B1120] p-4"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        a.type === "urgent"
                          ? "bg-[#EF4444]/10 text-[#EF4444]"
                          : a.type === "assignment"
                          ? "bg-[#F59E0B]/10 text-[#F59E0B]"
                          : "bg-[#0A3AEC]/10 text-[#3B82F6]"
                      }`}
                    >
                      {a.type}
                    </span>
                  </div>
                  <h3 className="text-sm font-medium text-[#F8FAFC]">{a.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#94A3B8]">{a.content}</p>
                  <p className="mt-2 text-[10px] text-[#475569]">
                    {a.facultyName ?? "Admin"} · {a.courseTitle ?? "General"}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
