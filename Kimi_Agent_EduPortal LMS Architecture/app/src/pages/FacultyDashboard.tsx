import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Users,
  Eye,
  BarChart3,
  TrendingUp,
  Video,
  Plus,
  ArrowRight,
  Clock,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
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
} from "recharts";

export default function FacultyDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: analytics, isLoading } = trpc.progress.getFacultyAnalytics.useQuery(undefined, { retry: false });
  const { data: myCourses } = trpc.course.facultyCourses.useQuery(undefined, { retry: false });
  const { data: announcements } = trpc.announcement.list.useQuery({});

  const viewsData = [
    { day: "Mon", views: 120 },
    { day: "Tue", views: 189 },
    { day: "Wed", views: 156 },
    { day: "Thu", views: 234 },
    { day: "Fri", views: 198 },
    { day: "Sat", views: 87 },
    { day: "Sun", views: 67 },
  ];

  const engagementData = [
    { course: "CS201", completion: 78 },
    { course: "CS301", completion: 65 },
    { course: "CS350", completion: 92 },
    { course: "CS240", completion: 54 },
  ];

  const quickStats = [
    {
      label: "Total Views",
      value: analytics?.totalViews ?? 0,
      icon: Eye,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Lectures",
      value: analytics?.totalLectures ?? 0,
      icon: Video,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Students",
      value: analytics?.totalStudents ?? 0,
      icon: Users,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Completion",
      value: "68%",
      icon: TrendingUp,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="faculty" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">
            Faculty Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Manage your courses and track student engagement
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 flex flex-wrap gap-3">
          <Button
            className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
            onClick={() => navigate("/faculty/upload")}
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload Video
          </Button>
          <Button
            variant="outline"
            className="border-[#1E293B] bg-[#0B1120] text-[#F8FAFC] hover:bg-[#111D32]"
            onClick={() => navigate("/faculty/announcements")}
          >
            <FileText className="mr-2 h-4 w-4" />
            New Announcement
          </Button>
          <Button
            variant="outline"
            className="border-[#1E293B] bg-[#0B1120] text-[#F8FAFC] hover:bg-[#111D32]"
            onClick={() => navigate("/faculty/analytics")}
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            View Analytics
          </Button>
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
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#111D32]">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-[#F8FAFC]">{stat.value}</p>
                <p className="mt-1 text-xs text-[#94A3B8]">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Views Chart */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Weekly Views</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={viewsData}>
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
                <Line
                  type="monotone"
                  dataKey="views"
                  stroke="#0A3AEC"
                  strokeWidth={2}
                  dot={{ fill: "#0A3AEC" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Completion by Course */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Completion Rate by Course</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="course" stroke="#475569" fontSize={12} />
                <YAxis stroke="#475569" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0B1120",
                    border: "1px solid #1E293B",
                    borderRadius: "8px",
                    color: "#F8FAFC",
                  }}
                />
                <Bar dataKey="completion" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Content */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#F8FAFC]">My Courses</h2>
            <Button
              variant="ghost"
              size="sm"
              className="text-[#94A3B8] hover:text-[#F8FAFC]"
              onClick={() => navigate("/faculty/content")}
            >
              Manage Content
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            {myCourses?.slice(0, 5).map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 rounded-xl border border-[#1E293B] bg-[#0B1120] p-4"
              >
                <img
                  src={course.thumbnail ?? "/images/course-data-structures.jpg"}
                  alt={course.title}
                  className="h-14 w-20 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="truncate text-sm font-medium text-[#F8FAFC]">{course.title}</h3>
                  <p className="text-xs text-[#94A3B8]">{course.code}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#475569]">
                  <span className="flex items-center gap-1">
                    <Video className="h-3 w-3" />
                    {course.lectureCount ?? 0}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${
                    course.status === "published"
                      ? "bg-[#10B981]/10 text-[#10B981]"
                      : "bg-[#F59E0B]/10 text-[#F59E0B]"
                  }`}>
                    {course.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
