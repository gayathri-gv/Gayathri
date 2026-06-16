import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  GraduationCap,
  ArrowLeft,
  LogIn,
  User,
  Shield,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function getOAuthUrl() {
  const authUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${authUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      {/* Left Side - Branding */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050A14] via-[#050A14]/80 to-transparent" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A3AEC]">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-[#F8FAFC]">
              Welcome to
              <br />
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                EduPortal
              </span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              The unified platform for modern education. Access video lectures, track your progress,
              and connect with faculty — all in one place.
            </p>
          </div>
          <div className="flex gap-6 text-xs text-[#475569]">
            <span className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              500+ Lectures
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              12,000+ Students
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-3 w-3" />
              Secure Login
            </span>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex flex-1 items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A3AEC]">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-[#F8FAFC]">EduPortal</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#F8FAFC]">Sign In</h1>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Access your learning dashboard
            </p>
          </div>

          <div className="space-y-4">
            {/* OAuth Login */}
            <a
              href={getOAuthUrl()}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#1E293B] bg-[#0B1120] px-4 py-3.5 text-sm font-medium text-[#F8FAFC] transition-all hover:border-[#3B82F6] hover:bg-[#111D32]"
            >
              <LogIn className="h-5 w-5 text-[#0A3AEC]" />
              Continue with Kimi OAuth
            </a>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#1E293B]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[#050A14] px-3 text-[#475569]">or continue as</span>
              </div>
            </div>

            {/* Role Selection */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-auto border-[#1E293B] bg-[#0B1120] py-4 text-[#94A3B8] hover:bg-[#111D32] hover:text-[#F8FAFC]"
                onClick={() => navigate("/dashboard")}
              >
                <User className="mb-1 mr-2 h-4 w-4" />
                Student
              </Button>
              <Button
                variant="outline"
                className="h-auto border-[#1E293B] bg-[#0B1120] py-4 text-[#94A3B8] hover:bg-[#111D32] hover:text-[#F8FAFC]"
                onClick={() => navigate("/faculty")}
              >
                <Shield className="mb-1 mr-2 h-4 w-4" />
                Faculty
              </Button>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-[#475569]">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
