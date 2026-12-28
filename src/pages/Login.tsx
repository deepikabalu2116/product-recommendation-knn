import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, AlertCircle } from "lucide-react";
import { User } from "../App";

interface LoginProps {
  setUser: (user: User | null) => void;
}

export default function Login({ setUser }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        navigate("/recommend");
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="luxury-panel p-8 sm:p-10 space-y-8">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 bg-[#1B1E24] border border-[#D4AF37]/40 text-[#D4AF37] rounded-xl flex items-center justify-center mx-auto">
            <LogIn className="w-5 h-5" />
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB]">
            Welcome Back
          </h1>
          <p className="text-sm text-[#9E988E]">
            Sign in to access personalized KNN recommendations and your saved wishlist.
          </p>
        </div>

        {error && (
          <div className="bg-red-950/50 border border-red-400/30 text-red-200 px-4 py-3 rounded-xl flex items-center gap-3 text-sm">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="login-email" className="block text-xs font-medium text-[#9E988E]">
              Email Address
            </label>
            <div className="relative">
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="luxury-input w-full pl-11 pr-4 py-3 text-sm"
              />
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-[#787268]" />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="login-password" className="block text-xs font-medium text-[#9E988E]">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="luxury-input w-full pl-11 pr-4 py-3 text-sm"
              />
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#787268]" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D4AF37] text-[#0B0C0F] py-3.5 rounded-xl text-sm font-semibold hover:bg-[#E6C86E] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-[#9E988E]">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-[#D4AF37] font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
