import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AIChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I am your EduPortal AI Study Assistant. I can help you understand concepts, recommend study materials, and answer questions about your courses. What would you like to learn about today?",
      timestamp: new Date(),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const chatMutation = trpc.ai.chat.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: data.response,
          timestamp: new Date(),
        },
      ]);
    },
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || chatMutation.isPending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    chatMutation.mutate({ message: input.trim() });
    setInput("");
  };

  const suggestions = [
    "Explain dynamic programming",
    "Help with SQL queries",
    "Study tips for exams",
    "Explain neural networks",
  ];

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="student" />
      <main className="ml-64 flex flex-1 flex-col">
        {/* Header */}
        <div className="border-b border-[#1E293B] bg-[#0B1120] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/10">
              <Sparkles className="h-5 w-5 text-[#8B5CF6]" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-[#F8FAFC]">AI Study Assistant</h1>
              <p className="text-xs text-[#94A3B8]">Powered by advanced AI for personalized learning</p>
            </div>
            <div className="ml-auto flex items-center gap-1 rounded-full bg-[#10B981]/10 px-2 py-1 text-[10px] text-[#10B981]">
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
              Online
            </div>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  msg.role === "assistant"
                    ? "bg-[#8B5CF6]/10"
                    : "bg-[#0A3AEC]/10"
                }`}>
                  {msg.role === "assistant" ? (
                    <Bot className="h-4 w-4 text-[#8B5CF6]" />
                  ) : (
                    <User className="h-4 w-4 text-[#0A3AEC]" />
                  )}
                </div>
                <div className={`max-w-[80%] rounded-xl px-4 py-3 ${
                  msg.role === "assistant"
                    ? "border border-[#1E293B] bg-[#0B1120]"
                    : "bg-[#0A3AEC] text-white"
                }`}>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                  <p className={`mt-1 text-[10px] ${
                    msg.role === "assistant" ? "text-[#475569]" : "text-blue-200"
                  }`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </motion.div>
            ))}

            {chatMutation.isPending && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5CF6]/10">
                  <Bot className="h-4 w-4 text-[#8B5CF6]" />
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#0B1120] px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-[#8B5CF6]" />
                  <span className="text-sm text-[#94A3B8]">Thinking...</span>
                </div>
              </motion.div>
            )}

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setInput(s);
                    }}
                    className="rounded-full border border-[#1E293B] bg-[#0B1120] px-3 py-1.5 text-xs text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F8FAFC]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-[#1E293B] bg-[#0B1120] px-6 py-4">
          <form onSubmit={handleSubmit} className="mx-auto flex max-w-3xl gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about your courses..."
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC] placeholder:text-[#475569]"
            />
            <Button
              type="submit"
              disabled={chatMutation.isPending || !input.trim()}
              className="bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
