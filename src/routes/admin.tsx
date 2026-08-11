import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { photos } from "@/data/wedding";
import {
  LayoutDashboard,
  Sparkles,
  Heart,
  CalendarDays,
  Image as ImageIcon,
  FolderOpen,
  Users,
  Music,
  Sliders,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/hero", label: "Hero & Ganesha", icon: Sparkles },
  { to: "/admin/couple", label: "Couple & Story", icon: Heart },
  { to: "/admin/events", label: "Events", icon: CalendarDays },
  { to: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { to: "/admin/media", label: "Media Library", icon: FolderOpen },
  { to: "/admin/rsvp", label: "RSVP Guests", icon: Users },
  { to: "/admin/music", label: "Music & Sound", icon: Music },
  { to: "/admin/settings", label: "Wedding Settings", icon: Sliders },
];

function AdminLayout() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      
      // Protect admin routes — redirect unauthenticated visitors to login
      if (!currentUser && window.location.pathname !== "/admin/login") {
        navigate({ to: "/admin/login" });
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  // If on login page, render child component directly without layout sidebar
  if (typeof window !== "undefined" && window.location.pathname === "/admin/login") {
    return <Outlet />;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-nearblack text-gold-light">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold border-t-transparent" />
          <p className="font-heading text-sm tracking-[0.2em] uppercase">Loading Admin Console…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Outlet />;
  }

  const handleLogout = async () => {
    await signOut(auth);
    navigate({ to: "/admin/login" });
  };

  return (
    <div className="min-h-screen bg-[#141214] text-ivory flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gold/20 bg-nearblack/90 p-5 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo & Header */}
          <div className="flex items-center gap-3 pb-6 border-b border-gold/15">
            <img
              src={photos.monogram}
              alt="S & J Monogram"
              className="h-10 w-10 rounded-full border border-gold/40 object-contain"
            />
            <div>
              <h2 className="font-display text-lg font-medium text-gold-light">Sriya &amp; Janak</h2>
              <p className="label-caps text-[0.6rem] text-gold/70">Wedding Admin CMS</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="mt-6 space-y-1.5" aria-label="Admin Sections">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.exact }}
                  activeProps={{
                    className:
                      "bg-gold/15 text-gold-light border-l-2 border-gold shadow-[0_0_15px_rgba(201,168,76,0.15)] font-medium",
                  }}
                  inactiveProps={{
                    className: "text-ivory/70 hover:bg-gold/10 hover:text-ivory border-l-2 border-transparent",
                  }}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-r-md text-sm transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-gold" />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 opacity-40" />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Info & Logout */}
        <div className="mt-8 pt-4 border-t border-gold/15 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-ivory/60 truncate max-w-[140px]">
            <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
            <span className="truncate">{user.email || "Admin User"}</span>
          </div>
          <button
            onClick={handleLogout}
            title="Log out"
            className="flex items-center gap-1 text-gold-light/80 hover:text-gold p-1.5 rounded hover:bg-gold/10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl">
        <Outlet />
      </main>
    </div>
  );
}
