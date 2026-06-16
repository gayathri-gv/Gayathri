import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Search, Filter, Play, Clock, GraduationCap, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

export default function StudentCourses() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const { data: courses, isLoading } = trpc.course.list.useQuery();
  const { data: myCourses } = trpc.course.myCourses.useQuery(undefined, { retry: false });
  const enrollMutation = trpc.course.enroll.useMutation({
    onSuccess: () => {
      window.location.reload();
    },
  });

  const enrolledIds = new Set(myCourses?.map((c) => c.id) ?? []);

  const filtered = courses?.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ? true :
      filter === "enrolled" ? enrolledIds.has(c.id) :
      filter === "available" ? !enrolledIds.has(c.id) : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="student" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">My Courses</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Browse and enroll in courses</p>
        </div>

        {/* Filter Bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
            <Input
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-[#1E293B] bg-[#0B1120] pl-10 text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#3B82F6]"
            />
          </div>
          <div className="flex gap-2">
            {["all", "enrolled", "available"].map((f) => (
              <Button
                key={f}
                variant={filter === f ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(f)}
                className={filter === f
                  ? "bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                  : "border-[#1E293B] bg-[#0B1120] text-[#94A3B8] hover:bg-[#111D32]"
                }
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-64 w-full bg-[#111D32]" />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered?.map((course, i) => {
              const isEnrolled = enrolledIds.has(course.id);
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="group overflow-hidden rounded-xl border border-[#1E293B] bg-[#0B1120] transition-all hover:border-[#3B82F6]"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={course.thumbnail ?? "/images/course-data-structures.jpg"}
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent" />
                    {isEnrolled && (
                      <div className="absolute right-3 top-3 rounded-full bg-[#10B981]/90 px-2 py-1 text-[10px] font-medium text-white">
                        Enrolled
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="rounded bg-[#111D32] px-2 py-0.5 text-[10px] text-[#94A3B8]">
                        {course.code}
                      </span>
                    </div>
                    <h3 className="mb-1 text-sm font-semibold text-[#F8FAFC]">{course.title}</h3>
                    <p className="mb-3 line-clamp-2 text-xs text-[#94A3B8]">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#475569]">{course.facultyName ?? "Faculty"}</span>
                      {isEnrolled ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-[#1E293B] text-[#94A3B8] hover:bg-[#111D32]"
                          onClick={() => navigate(`/courses`)}
                        >
                          <Play className="mr-1 h-3 w-3" />
                          Continue
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                          onClick={() => enrollMutation.mutate({ courseId: course.id })}
                          disabled={enrollMutation.isPending}
                        >
                          <GraduationCap className="mr-1 h-3 w-3" />
                          Enroll
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
