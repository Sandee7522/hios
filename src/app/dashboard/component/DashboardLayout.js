"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, LayoutDashboard, LibraryBig, Headphones, BriefcaseBusiness, Menu, X, LogOut, User } from "lucide-react";
import styles from "../dashboard.module.css";
import { logout, getUserProfile } from "../utils/auth";
import ConfirmModal from "@/components/common/ConfirmModal";

export default function DashboardLayout({ children, role }) {
  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef(null);

  const [userProfile, setUserProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [studentSidebarOpen, setStudentSidebarOpen] = useState(false);

  // =============================
  // Load Profile
  // =============================
  useEffect(() => {
    try {
      const profile = getUserProfile();
      setUserProfile(profile || null);
    } catch (error) {
      console.error("Profile load failed:", error);
      setUserProfile(null);
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  // =============================
  // Close dropdown on outside click
  // =============================
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // =============================
  // Navigation
  // =============================
  const navigationItems = useMemo(() => {
    return [
      { name: "Dashboard", href: "/dashboard" },
      { name: "Profile", href: "/dashboard/profile" },
    ];
  }, []);

  // =============================
  // Logout
  // =============================
  const handleLogout = useCallback(() => {
    setShowLogoutModal(true);
  }, []);

  if (!role) return null;

  const isAdminView = role === "admin";

  const studentNavigation = [
    { name: "Explore Courses", href: "/dashboard/courses", icon: BookOpen },
    { name: "Overview", href: "/dashboard/overview", icon: LayoutDashboard },
    { name: "My Courses", href: "/dashboard/myCourses", icon: LibraryBig },
    { name: "Support", href: "/dashboard/support", icon: Headphones },
    { name: "Career Services", href: "/dashboard/career", icon: BriefcaseBusiness },
  ];

  if (role === "user") {
    const getInitial = userProfile?.name?.charAt(0)?.toUpperCase() || "U";

    return (
      <div className="min-h-screen bg-[#f7f9fc] text-slate-900">
        <aside
          className={`fixed inset-y-0 left-0 z-[1100] w-[260px] bg-white border-r border-slate-200 transition-transform duration-300 lg:translate-x-0 ${
            studentSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-[76px] items-center justify-between px-6 border-b border-slate-100">
            <Link href="/dashboard/overview" className="flex items-center gap-3 no-underline">
              <img src="/velhu-logo.avif" alt="VELHU" className="h-9 w-auto" />
            </Link>
            <button
              type="button"
              onClick={() => setStudentSidebarOpen(false)}
              className="rounded-lg p-2 text-slate-500 lg:hidden"
              aria-label="Close navigation"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="px-4 py-6">
            {studentNavigation.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href === "/dashboard/courses" && pathname.startsWith("/dashboard/component"));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setStudentSidebarOpen(false)}
                  className={`mb-2 flex h-14 items-center gap-4 rounded-xl px-4 no-underline transition-colors ${
                    isActive
                      ? "bg-[#eef1ff] text-[#ef4056]"
                      : "text-[#60739f] hover:bg-slate-50 hover:text-[#4b6bc4]"
                  }`}
                >
                  <Icon
                    size={23}
                    strokeWidth={isActive ? 2.2 : 1.7}
                    className={isActive ? "text-[#ef4056]" : "text-[#7187ad]"}
                  />
                  <span className="text-[16px] font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="absolute bottom-5 left-4 right-4">
            <button
              type="button"
              onClick={() => router.push("/dashboard/profile")}
              className="mb-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-slate-600 hover:bg-slate-50"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8edff] text-sm font-bold text-[#5673c4]">
                {getInitial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">{userProfile?.name || "Student"}</p>
                <p className="truncate text-xs text-slate-400">View profile</p>
              </div>
              <User size={17} />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </aside>

        {studentSidebarOpen && (
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setStudentSidebarOpen(false)}
            className="fixed inset-0 z-[1050] bg-slate-950/30 backdrop-blur-sm lg:hidden"
          />
        )}

        <div className="lg:ml-[260px]">
          <header className="sticky top-0 z-[1000] hidden h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-8 backdrop-blur lg:flex">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5673c4]">VELHU Learning</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">Build skills. Create projects. Grow your career.</p>
            </div>
            <div className="flex items-center gap-3" ref={dropdownRef}>
              <div className="hidden rounded-full border border-[#e5eafb] bg-[#f7f9ff] px-4 py-2 text-xs font-semibold text-[#60739f] xl:block">
                Special Offer: 25% enrollment benefit
              </div>
              <Link href="/dashboard/courses" className="rounded-full bg-[#ef4056] px-5 py-2.5 text-sm font-bold text-white no-underline shadow-[0_8px_18px_rgba(239,64,86,.20)]">
                Enroll Now
              </Link>
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                className="relative flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-2 pr-3 text-left"
                aria-expanded={profileOpen}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef1ff] text-sm font-bold text-[#5673c4]">
                  {getInitial}
                </span>
                <span className="max-w-28 truncate text-sm font-semibold text-slate-700">{userProfile?.name || "Student"}</span>
              </button>
              {profileOpen && (
                <div className="absolute right-8 top-[66px] w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-[0_16px_40px_rgba(15,23,42,.15)]">
                  <button type="button" onClick={() => router.push("/dashboard/profile")} className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">View profile</button>
                  <button type="button" onClick={() => router.push("/dashboard/myCourses")} className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">My courses</button>
                  <button type="button" onClick={handleLogout} className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-500 hover:bg-red-50">Logout</button>
                </div>
              )}
            </div>
          </header>
          <header className="sticky top-0 z-[1000] flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur lg:hidden">
            <button
              type="button"
              onClick={() => setStudentSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600"
              aria-label="Open navigation"
            >
              <Menu size={24} />
            </button>
            <img src="/velhu-logo.avif" alt="VELHU" className="h-8 w-auto" />
            <div className="h-9 w-9" />
          </header>
          <main className="mx-auto w-full max-w-[1400px] px-5 py-8 sm:px-8 lg:px-10">
            {children}
          </main>
        </div>

        <ConfirmModal
          isOpen={showLogoutModal}
          title="Logout"
          message="Are you sure you want to logout?"
          confirmText="Logout"
          cancelText="Cancel"
          variant="warning"
          onConfirm={() => {
            setShowLogoutModal(false);
            logout();
          }}
          onCancel={() => setShowLogoutModal(false)}
        />
      </div>
    );
  }

  return (
    <div className={styles.dashboardContainer}>
      {/* ================= NAVBAR ================= */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          backgroundColor: "var(--dashboard-surface)",
          borderBottom: "1px solid var(--dashboard-border)",
        }}
      >
        <div
          style={{
            maxWidth: isAdminView ? "none" : "1400px",
            margin: "0 auto",
            padding: "0 1.5rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "70px",
            }}
          >
            {/* ===== Left Brand ===== */}
            <h2 style={{ fontWeight: "700" }}>
              {role === "admin"
                ? "Admin Panel"
                : role === "instructor"
                ? "Instructor Hub"
                : "Student Portal"}
            </h2>

            {/* ===== Navigation ===== */}
            <div style={{ display: "flex", gap: "1rem" }}>
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    style={{
                      padding: "0.5rem 1rem",
                      borderRadius: "6px",
                      backgroundColor: isActive ? "#1e293b" : "transparent",
                      color: isActive ? "#3b82f6" : "#94a3b8",
                      textDecoration: "none",
                    }}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* ===== User Section ===== */}
            <div style={{ position: "relative" }} ref={dropdownRef}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                onClick={() => setProfileOpen((prev) => !prev)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #3b82f6, #10b981)",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {userProfile?.name?.charAt(0)?.toUpperCase() || "U"}
              </motion.div>

              {/* ===== Dropdown ===== */}
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "55px",
                      width: "260px",
                      backgroundColor: "#0f172a",
                      borderRadius: "12px",
                      padding: "1rem",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                      border: "1px solid #1e293b",
                      zIndex: 999,
                    }}
                  >
                    {/* User Info */}
                    <div style={{ marginBottom: "1rem" }}>
                      <p style={{ fontWeight: "600", margin: 0 }}>
                        {userProfile?.name || "User"}
                      </p>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "#94a3b8",
                          margin: 0,
                        }}
                      >
                        {userProfile?.email || ""}
                      </p>
                    </div>

                    <hr style={{ borderColor: "#1e293b" }} />

                    {/* Links */}
                    <div style={{ marginTop: "0.8rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <button
                        onClick={() => {
                          router.push("/dashboard/myCourses");
                          setProfileOpen(false);
                        }}
                        style={dropdownBtnStyle}
                      >
                        📚 My Courses
                      </button>

                      <button
                        onClick={() => {
                          router.push("/dashboard/profile");
                          setProfileOpen(false);
                        }}
                        style={dropdownBtnStyle}
                      >
                        ⚙ Profile
                      </button>

                      <button
                        onClick={handleLogout}
                        style={{ ...dropdownBtnStyle, color: "#ef4444" }}
                      >
                        🚪 Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ================= MAIN ================= */}
      <main
        style={{
          maxWidth: isAdminView ? "none" : "1400px",
          width: "100%",
          margin: "0 auto",
          padding: isAdminView ? "1rem 1.5rem 1.25rem" : "2rem 1.5rem",
        }}
      >
        {children}
      </main>

      <ConfirmModal
        isOpen={showLogoutModal}
        title="Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        variant="warning"
        onConfirm={() => {
          setShowLogoutModal(false);
          logout();
        }}
        onCancel={() => setShowLogoutModal(false)}
      />
    </div>
  );
}

// =============================
// Dropdown Button Style
// =============================
const dropdownBtnStyle = {
  background: "transparent",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  color: "#e2e8f0",
  padding: "0.5rem",
  borderRadius: "6px",
  textAlign: "left",
  cursor: "pointer",
  transition: "0.2s",
};