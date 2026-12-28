import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Recommend from "./pages/Recommend";
import Wishlist from "./pages/Wishlist";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { ToastProvider } from "./components/Toast";

export interface User {
  id: number;
  username: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/me", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0B0C0F]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#D4AF37]" />
      </div>
    );
  }

  return (
    <ToastProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#0B0C0F] text-[#F5F2EB] font-sans">
          <Navbar user={user} setUser={setUser} />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/recommend"
                element={user ? <Recommend /> : <Navigate to="/login" />}
              />
              <Route
                path="/wishlist"
                element={user ? <Wishlist /> : <Navigate to="/login" />}
              />
              <Route path="/login" element={<Login setUser={setUser} />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </main>
          <footer className="border-t border-white/10 bg-[#0B0C0F] mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E988E]">
              <span className="font-display text-base text-[#F5F2EB]">Product Recommender</span>
              <div className="flex items-center gap-6">
                <Link to="/" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
                <Link to="/recommend" className="hover:text-[#D4AF37] transition-colors">
                  Recommend
                </Link>
                <Link to="/wishlist" className="hover:text-[#D4AF37] transition-colors">
                  Wishlist
                </Link>
                <Link to="/about" className="hover:text-[#D4AF37] transition-colors">
                  About
                </Link>
              </div>
              <span>Curated K-Nearest Neighbors Engine</span>
            </div>
          </footer>
        </div>
      </Router>
    </ToastProvider>
  );
}
