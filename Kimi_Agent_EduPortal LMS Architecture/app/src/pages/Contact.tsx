import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  MessageSquare,
  GraduationCap,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/providers/trpc";

export default function Contact() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Message sent successfully!");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate({ name, email, subject, message });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "support@eduportal.edu" },
    { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
    { icon: MapPin, label: "Address", value: "123 University Ave, Tech City, TC 10001" },
    { icon: Clock, label: "Hours", value: "Mon-Fri: 9AM - 6PM EST" },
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
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-3xl font-bold text-[#F8FAFC]">Contact Us</h1>
          <p className="mt-2 text-[#94A3B8]">We would love to hear from you. Get in touch!</p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A3AEC]/10">
                    <Icon className="h-5 w-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#F8FAFC]">{info.label}</p>
                    <p className="text-sm text-[#94A3B8]">{info.value}</p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
            >
              <h3 className="mb-3 text-sm font-semibold text-[#F8FAFC]">Visit Our Guestbook</h3>
              <p className="mb-4 text-sm text-[#94A3B8]">
                Leave a public message or see what others are saying about EduPortal.
              </p>
              <Button
                className="w-full bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
                onClick={() => navigate("/guestbook")}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Open Guestbook
              </Button>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#0B1120] p-12 text-center"
              >
                <CheckCircle className="mb-4 h-16 w-16 text-[#10B981]" />
                <h2 className="text-xl font-bold text-[#F8FAFC]">Message Sent!</h2>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  Thank you for reaching out. We will get back to you within 24 hours.
                </p>
                <Button
                  className="mt-6 bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                  }}
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5 rounded-xl border border-[#1E293B] bg-[#0B1120] p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Name</label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Email</label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Subject</label>
                  <Input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What is this about?"
                    required
                    className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Message</label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your message..."
                    rows={6}
                    required
                    className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {submitMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
