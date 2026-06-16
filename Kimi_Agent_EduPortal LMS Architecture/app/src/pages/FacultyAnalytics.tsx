import { motion } from "framer-motion";
import {
  Eye,
  Clock,
  TrendingUp,
  Activity,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";

export default function FacultyAnalytics() {
  const { data: analytics, isLoading } = trpc.progress.getFacultyAnalytics.useQuery(undefined, { retry: false });

  const dailyViews = [
    { day: "Mon", views: 120, unique: 89 },
    { day: "Tue", views: 189, unique: 134 },
    { day: "Wed", views: 156, unique: 112 },
    { day: "Thu", views: 234, unique: 178 },
    { day: "Fri", views: 198, unique: 145 },
    { day: "Sat", views: 87, unique: 56 },
    { day: "Sun", views: 67, unique: 43 },
  ];

  const watchTime = [
    { time: "6AM", minutes: 45 },
    { time: "9AM", minutes: 180 },
    { time: "12PM", minutes: 320 },
    { time: "3PM", minutes: 280 },
    { time: "6PM", minutes: 420 },
    { time: "9PM", minutes: 350 },
    { time: "12AM", minutes: 120 },
  ];

  const engagementMetrics = [
    { label: "Avg Watch Time", value: "18m 42s", change: "+12%", up: true, icon: Clock },
    { label: "Completion Rate", value: "68%", change: "+5%", up: true, icon: TrendingUp },
    { label: "Student Engagement", value: "4.2/5", change: "+0.3", up: true, icon: Activity },
    { label: "Bounce Rate", value: "23%", change: "-8%", up: false, icon: ArrowDown },
  ];

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="faculty" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Student Analytics</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Detailed insights into student engagement</p>
        </div>

        {/* Key Metrics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            [...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-28 w-full bg-[#111D32]" />
            ))
          ) : (
            engagementMetrics.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-5"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#94A3B8]" />
                    <span className={`flex items-center gap-1 text-xs ${m.up ? "text-[#10B981]" : "text-[#EF4444]"}`}>
                      {m.up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                      {m.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-[#F8FAFC]">{m.value}</p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{m.label}</p>
                </motion.div>
              );
            })
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Daily Views */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Daily Views & Unique Viewers</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={dailyViews}>
                <defs>
                  <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0A3AEC" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0A3AEC" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area type="monotone" dataKey="views" stroke="#0A3AEC" fill="url(#viewsGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="unique" stroke="#8B5CF6" fill="none" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Watch Time Heatmap */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Watch Time by Hour</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={watchTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="time" stroke="#475569" fontSize={12} />
                <YAxis stroke="#475569" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0B1120",
                    border: "1px solid #1E293B",
                    borderRadius: "8px",
                    color: "#F8FAFC",
                  }}
                />
                <Bar dataKey="minutes" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Lectures */}
        <div className="mt-8 rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
          <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Top Performing Lectures</h3>
          <div className="space-y-3">
            {analytics?.topLectures?.map((lecture, i) => (
              <motion.div
                key={lecture.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 rounded-lg border border-[#1E293B] bg-[#111D32] p-4"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A3AEC]/10 text-sm font-bold text-[#0A3AEC]">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">{lecture.title}</p>
                  <p className="text-xs text-[#475569]">{lecture.unit}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#94A3B8]">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {lecture.viewCount ?? 0}
                  </span>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-[#111D32]">
                    <div
                      className="h-full rounded-full bg-[#0A3AEC]"
                      style={{ width: `${Math.min(100, ((lecture.viewCount ?? 0) / 500) * 100)}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
