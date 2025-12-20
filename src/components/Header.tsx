"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  Bell,
  Search,
  User,
  Shield,
  Globe,
  LogIn,
  LogOut,
} from "lucide-react";

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

// Clean user typing — safe for null, undefined & partial data
type AppUser = {
  type?: string;     // "admin" | "writer" | "employer" etc
  name?: string;
  email?: string;
  category?: string;
};

const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  const router = useRouter();

  // 🔹 Placeholder simulated auth (remove when real auth is ready)
  const user: AppUser | null = null;
  const isAuthenticated: boolean = false;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { id: "home", label: "Home", icon: null },
    { id: "jobs", label: "Jobs", icon: Search },
    { id: "news", label: "News", icon: Bell },
    { id: "services", label: "Services", icon: Globe },
    { id: "freelance", label: "Freelance", icon: User },
  ];

  const userMenuItems: { id: string; label: string; icon: any }[] = [
    { id: "profile", label: "Profile", icon: User },
    { id: "alerts", label: "Alerts", icon: Bell },
    { id: "logout", label: "Logout", icon: LogOut },
  ];

  // 🔥 Correct safe admin injection — no TS error
  if ((user as AppUser | null)?.type === "admin") {
    userMenuItems.unshift({
      id: "admin",
      label: "Admin Dashboard",
      icon: Shield,
    });
  }

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const navigateTo = (page: string) => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="w-full bg-white shadow sticky top-0 z-30">
      <div className="mx-auto flex items-center justify-between p-4 max-w-6xl">
        {/* Logo */}
        <div
          className="font-bold text-xl text-blue-600 cursor-pointer"
          onClick={() => navigateTo("home")}
        >
          KaamKhojo
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`text-sm font-medium ${
                currentPage === item.id
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex items-center border rounded px-2 py-1">
            <Search className="h-4 w-4 text-gray-500" />
            <input
              className="ml-2 outline-none text-sm"
              placeholder="Search Jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Auth Section */}
          {isAuthenticated ? (
            <div className="relative">
              <User
                className="cursor-pointer"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              />

              {isUserMenuOpen && (
                <div className="absolute right-0 bg-white rounded shadow p-3 w-40">
                  {userMenuItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 cursor-pointer hover:text-blue-600 py-1"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigateTo("login")}
              className="flex items-center gap-1 px-3 py-1 text-sm border rounded hover:bg-gray-100"
            >
              <LogIn className="w-4 h-4" /> Login
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-40">
          <div className="absolute top-0 right-0 h-full w-64 bg-white p-4 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold">Menu</span>
              <X
                className="cursor-pointer"
                onClick={() => setIsMobileMenuOpen(false)}
              />
            </div>

            {navItems.map((item) => (
              <div
                key={item.id}
                className="py-2 cursor-pointer hover:text-blue-600"
                onClick={() => navigateTo(item.id)}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
