import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useWeddingData } from "@/lib/useWeddingData";
import { subscribeRSVPs, type RSVPResponse } from "@/lib/rsvpService";
import {
  Users,
  CalendarDays,
  Image as ImageIcon,
  Sparkles,
  Music,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const data = useWeddingData();
  const [rsvps, setRsvps] = useState<RSVPResponse[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeRSVPs((list) => setRsvps(list));
    return () => unsubscribe();
  }, []);

  const totalGuestsAttending = rsvps
    .filter((r) => r.attending === "yes")
    .reduce((sum, r) => sum + (r.guestCount || 1), 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl text-gold-light">Wedding CMS Dashboard</h1>
        <p className="mt-1 text-sm text-ivory/60">
          Realtime control panel for Sriya &amp; Janak's wedding invitation
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-5 shadow-lg">
          <div className="flex items-center justify-between text-gold-light">
            <span className="label-caps">Total RSVPs</span>
            <Users className="h-5 w-5 text-gold" />
          </div>
          <p className="mt-3 font-display text-4xl text-ivory">{rsvps.length}</p>
          <p className="mt-1 text-xs text-gold/80">{totalGuestsAttending} guests attending</p>
        </div>

        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-5 shadow-lg">
          <div className="flex items-center justify-between text-gold-light">
            <span className="label-caps">Celebration Events</span>
            <CalendarDays className="h-5 w-5 text-gold" />
          </div>
          <p className="mt-3 font-display text-4xl text-ivory">{data.events.length}</p>
          <p className="mt-1 text-xs text-ivory/60">24–27 August 2026</p>
        </div>

        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-5 shadow-lg">
          <div className="flex items-center justify-between text-gold-light">
            <span className="label-caps">Gallery Photos</span>
            <ImageIcon className="h-5 w-5 text-gold" />
          </div>
          <p className="mt-3 font-display text-4xl text-ivory">{data.gallery.length}</p>
          <p className="mt-1 text-xs text-ivory/60">High-res photos</p>
        </div>

        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-5 shadow-lg">
          <div className="flex items-center justify-between text-gold-light">
            <span className="label-caps">Music Status</span>
            <Music className="h-5 w-5 text-gold" />
          </div>
          <p className="mt-3 font-display text-lg text-gold-light truncate">/audio/wedding-song.mp3</p>
          <p className="mt-1 text-xs text-ivory/60">Autoplay on entry active</p>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Current Hero Preview */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gold/15 pb-4">
            <h3 className="font-display text-xl text-gold-light">Current Hero Visual</h3>
            <Link
              to="/admin/hero"
              className="flex items-center gap-1 text-xs text-gold hover:underline"
            >
              Manage Hero <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded border border-gold/30">
            <img
              src={data.hero.heroImage}
              alt="Hero Couple Visual"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-nearblack/80 via-transparent to-transparent p-4 flex flex-col justify-end">
              <p className="font-display text-lg text-ivory">
                {data.hero.brideName} &amp; {data.hero.groomName}
              </p>
              <p className="text-xs text-gold-light">{data.hero.dateText}</p>
            </div>
          </div>
        </div>

        {/* Recent RSVPs */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gold/15 pb-4">
            <h3 className="font-display text-xl text-gold-light">Recent RSVPs</h3>
            <Link
              to="/admin/rsvp"
              className="flex items-center gap-1 text-xs text-gold hover:underline"
            >
              View All ({rsvps.length}) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {rsvps.length === 0 ? (
            <p className="text-sm text-ivory/50 italic py-6 text-center">
              No RSVPs received yet. Submissions on the public site will appear here in real time.
            </p>
          ) : (
            <div className="space-y-3">
              {rsvps.slice(0, 4).map((r) => (
                <div
                  key={r.id || r.name}
                  className="flex items-center justify-between border-b border-gold/10 pb-2.5 text-sm"
                >
                  <div>
                    <p className="font-medium text-ivory">{r.name}</p>
                    <p className="text-xs text-ivory/50">
                      {r.guestCount} guest{r.guestCount > 1 ? "s" : ""} · {r.message || "No note"}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs label-caps ${
                      r.attending === "yes"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    }`}
                  >
                    {r.attending === "yes" ? "Attending" : "Regret"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
