import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Mail, Lock, User as UserIcon, AlertCircle, CheckCircle2 } from "lucide-react";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => navigate("/login"), 1600);
      } else {
        setError(data.error || "Unable to create account");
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
            <UserPlus className="w-5 h-5" />
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB]">
            Create Account
          </h1>
          <p className="text-sm text-[#9E988E]">
            Register to save wishlists, rate products, and post reviews.
          </p>
        </div>

        {error && (
          <div className="bg-red-950/50 border border-red-400/30 text-red-200 px-4 py-3 rounded-xl flex items-center gap-3 text-sm">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-emerald-950/50 border border-emerald-400/30 text-emerald-200 px-4 py-3 rounded-xl flex items-center gap-3 text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Account created. Redirecting to sign in...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="signup-username" className="block text-xs font-medium text-[#9E988E]">
              Username
            </label>
            <div className="relative">
              <input
                id="signup-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="johndoe"
                className="luxury-input w-full pl-11 pr-4 py-3 text-sm"
              />
              <UserIcon className="absolute left-3.5 top-3.5 w-4 h-4 text-[#787268]" />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="signup-email" className="block text-xs font-medium text-[#9E988E]">
              Email Address
            </label>
            <div className="relative">
              <input
                id="signup-email"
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
            <label htmlFor="signup-password" className="block text-xs font-medium text-[#9E988E]">
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a secure password"
                className="luxury-input w-full pl-11 pr-4 py-3 text-sm"
              />
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#787268]" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full bg-[#D4AF37] text-[#0B0C0F] py-3.5 rounded-xl text-sm font-semibold hover:bg-[#E6C86E] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-[#9E988E]">
          Already have an account?{" "}
          <Link to="/login" className="text-[#D4AF37] font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
