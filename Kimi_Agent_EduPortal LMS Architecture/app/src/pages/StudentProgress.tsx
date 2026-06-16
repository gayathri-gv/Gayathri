import { motion } from "framer-motion";
import {
  TrendingUp,
  Clock,
  Target,
  Flame,
  BarChart3,
  CheckCircle,
  BookOpen,
  Activity,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#0A3AEC", "#8B5CF6", "#10B981", "#F59E0B", "#EF4444", "#14B8A6"];

export default function StudentProgress() {
  const { data: stats, isLoading } = trpc.progress.getStudentStats.useQuery(undefined, { retry: false });
  const { data: myCourses } = trpc.course.myCourses.useQuery(undefined, { retry: false });

  const weeklyData = [
    { day: "Mon", hours: 2.5 },
    { day: "Tue", hours: 3.8 },
    { day: "Wed", hours: 1.5 },
    { day: "Thu", hours: 4.2 },
    { day: "Fri", hours: 3.0 },
    { day: "Sat", hours: 5.5 },
    { day: "Sun", hours: 2.0 },
  ];

  const completionData = myCourses?.map((c, i) => ({
    name: c.title.split(" ").slice(0, 2).join(" "),
    progress: c.progress ?? 0,
    fill: COLORS[i % COLORS.length],
  })) ?? [];

  const overviewCards = [
    {
      label: "Lectures Watched",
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
      label: "Hours Learned",
      value: stats ? Math.round((stats.totalWatchTime ?? 0) / 3600) : 0,
      icon: Clock,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Current Streak",
      value: 12,
      icon: Flame,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="student" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Progress Tracker</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Track your learning journey</p>
        </div>

        {/* Overview Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#111D32]">
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <p className="text-2xl font-bold text-[#F8FAFC]">{card.value}</p>
                <p className="mt-1 text-xs text-[#94A3B8]">{card.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Weekly Study Hours */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Weekly Study Hours</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="day" stroke="#475569" fontSize={12} />
                <YAxis stroke="#475569" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0B1120",
                    border: "1px solid #1E293B",
                    borderRadius: "8px",
                    color: "#F8FAFC",
                  }}
                />
                <Bar dataKey="hours" fill="#0A3AEC" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Course Completion */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Course Completion</h3>
            {completionData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={completionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    dataKey="progress"
                    nameKey="name"
                  >
                    {completionData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "#0B1120",
                      border: "1px solid #1E293B",
                      borderRadius: "8px",
                      color: "#F8FAFC",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[250px] items-center justify-center text-sm text-[#475569]">
                Enroll in courses to see progress
              </div>
            )}
          </div>
        </div>

        {/* Learning Activity Timeline */}
        <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
          <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Recent Activity</h3>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full bg-[#111D32]" />
              ))}
            </div>
          ) : stats?.recentActivity && stats.recentActivity.length > 0 ? (
            <div className="space-y-3">
              {stats.recentActivity.slice(0, 10).map((activity, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 rounded-lg border border-[#1E293B] bg-[#111D32] p-3"
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${activity.completed ? "bg-[#10B981]/10" : "bg-[#0A3AEC]/10"}`}>
                    {activity.completed ? (
                      <CheckCircle className="h-4 w-4 text-[#10B981]" />
                    ) : (
                      <Activity className="h-4 w-4 text-[#0A3AEC]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm text-[#F8FAFC]">{activity.lectureTitle}</p>
                    <p className="text-xs text-[#475569]">{activity.courseTitle}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#94A3B8]">
                      {Math.round((activity.watchTime ?? 0) / 60)}m watched
                    </p>
                    <p className="text-[10px] text-[#475569]">
                      {new Date(activity.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex h-32 items-center justify-center text-sm text-[#475569]">
              No recent activity. Start watching lectures!
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
