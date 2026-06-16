import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Send,
  GraduationCap,
  ArrowLeft,
  User,
  Clock,
  Heart,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { trpc } from "@/providers/trpc";

export default function Guestbook() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");

  const { data: messages, isLoading } = trpc.message.list.useQuery();
  const utils = trpc.useUtils();

  const createMutation = trpc.message.create.useMutation({
    onSuccess: () => {
      toast.success("Message posted!");
      utils.message.list.invalidate();
      setName("");
      setEmail("");
      setContent("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ name, email, content });
  };

  const avatarColors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-teal-500",
    "bg-amber-500",
    "bg-rose-500",
    "bg-indigo-500",
  ];

  return (
    <div className="min-h-screen bg-[#050A14]">
      {/* Header */}
      <nav className="border-b border-[#1E293B] bg-[#0B1120]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A3AEC]">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[#F8FAFC]">EduPortal</span>
          </div>
          <button
            onClick={() => navigate("/contact")}
            className="flex items-center gap-2 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Contact
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <MessageSquare className="mx-auto mb-4 h-12 w-12 text-[#8B5CF6]" />
          <h1 className="text-3xl font-bold text-[#F8FAFC]">Guestbook</h1>
          <p className="mt-2 text-[#94A3B8]">Leave a message and see what others are saying</p>
        </motion.div>

        {/* Post Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="mb-12 rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
        >
          <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Write a Message</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
            />
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
            />
          </div>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts about EduPortal..."
            rows={3}
            required
            className="mt-4 border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
          />
          <Button
            type="submit"
            disabled={createMutation.isPending}
            className="mt-4 bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
          >
            <Send className="mr-2 h-4 w-4" />
            {createMutation.isPending ? "Posting..." : "Post Message"}
          </Button>
        </motion.form>

        {/* Messages */}
        <div className="space-y-4">
          {isLoading ? (
            [...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-28 w-full bg-[#111D32]" />
            ))
          ) : messages?.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-5 transition-all hover:border-[#3B82F6]/30"
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${avatarColors[i % avatarColors.length]} text-sm font-bold text-white`}>
                  {msg.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium text-[#F8FAFC]">{msg.name}</span>
                      <span className="ml-2 text-xs text-[#475569]">{msg.email}</span>
                    </div>
                    <span className="flex items-center gap-1 text-[10px] text-[#475569]">
                      <Clock className="h-3 w-3" />
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{msg.content}</p>
                  <div className="mt-3 flex items-center gap-1 text-[#475569]">
                    <Heart className="h-3 w-3" />
                    <span className="text-[10px]">Appreciated</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
