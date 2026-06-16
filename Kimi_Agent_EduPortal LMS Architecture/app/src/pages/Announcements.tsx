import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Megaphone,
  BookOpen,
  AlertTriangle,
  Calendar,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

const typeConfig: Record<string, { icon: typeof Bell; color: string; bg: string }> = {
  urgent: { icon: AlertTriangle, color: "text-[#EF4444]", bg: "bg-[#EF4444]/10" },
  assignment: { icon: BookOpen, color: "text-[#F59E0B]", bg: "bg-[#F59E0B]/10" },
  lecture: { icon: Megaphone, color: "text-[#8B5CF6]", bg: "bg-[#8B5CF6]/10" },
  general: { icon: Bell, color: "text-[#3B82F6]", bg: "bg-[#3B82F6]/10" },
};

export default function Announcements() {
  const [filter, setFilter] = useState<string>("all");
  const { data: announcements, isLoading } = trpc.announcement.list.useQuery({});
  const utils = trpc.useUtils();
  const markReadMutation = trpc.announcement.markRead.useMutation({
    onSuccess: () => {
      toast.success("Marked as read");
      utils.announcement.list.invalidate();
    },
  });

  const filtered = announcements?.filter((a) =>
    filter === "all" ? true : a.type === filter
  );

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="student" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Announcements</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Stay updated with the latest news</p>
        </div>

        {/* Type Filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["all", "general", "lecture", "assignment", "urgent"].map((t) => (
            <Button
              key={t}
              variant={filter === t ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(t)}
              className={filter === t
                ? "bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                : "border-[#1E293B] bg-[#0B1120] text-[#94A3B8]"
              }
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Button>
          ))}
        </div>

        {/* Announcements List */}
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-32 w-full bg-[#111D32]" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered?.map((a, i) => {
              const config = typeConfig[a.type ?? "general"] ?? typeConfig.general;
              const Icon = config.icon;
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-5 transition-all hover:border-[#3B82F6]/30"
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
                      <Icon className={`h-5 w-5 ${config.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-[#F8FAFC]">{a.title}</h3>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 text-[10px] text-[#94A3B8] hover:text-[#10B981]"
                          onClick={() => markReadMutation.mutate({ announcementId: a.id })}
                        >
                          <Check className="mr-1 h-3 w-3" />
                          Mark Read
                        </Button>
                      </div>
                      <p className="mt-1 text-sm text-[#94A3B8]">{a.content}</p>
                      <div className="mt-3 flex items-center gap-4 text-[10px] text-[#475569]">
                        <span>{a.facultyName ?? "Admin"}</span>
                        {a.courseTitle && (
                          <span className="rounded bg-[#111D32] px-2 py-0.5">{a.courseTitle}</span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(a.createdAt).toLocaleDateString()}
                        </span>
                      </div>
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
