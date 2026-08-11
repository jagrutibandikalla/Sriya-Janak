import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { subscribeRSVPs, deleteRSVP, type RSVPResponse } from "@/lib/rsvpService";
import { toast } from "sonner";
import { Users, Search, Trash2, Download, CheckCircle2, XCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/admin/rsvp")({
  component: AdminRSVPCMS,
});

function AdminRSVPCMS() {
  const [rsvps, setRsvps] = useState<RSVPResponse[]>([]);
  const [search, setSearch] = useState("");
  const [filterState, setFilterState] = useState<"all" | "yes" | "no">("all");

  useEffect(() => {
    const unsubscribe = subscribeRSVPs((list) => setRsvps(list));
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Delete RSVP response for ${name}?`)) {
      try {
        await deleteRSVP(id);
        toast.success("RSVP deleted");
      } catch (err) {
        toast.error("Failed to delete RSVP");
      }
    }
  };

  const handleExportCSV = () => {
    if (rsvps.length === 0) {
      toast.error("No RSVPs to export");
      return;
    }
    const headers = ["Name", "Attending", "Guest Count", "Message", "Submitted At"];
    const rows = rsvps.map((r) => [
      `"${r.name}"`,
      r.attending,
      r.guestCount,
      `"${(r.message || "").replace(/"/g, '""')}"`,
      `"${r.submittedAt}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `sriya_janak_rsvp_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("RSVP list exported to CSV!");
  };

  const filteredRSVPs = rsvps.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterState === "all" || r.attending === filterState;
    return matchesSearch && matchesFilter;
  });

  const totalAttendingGuests = rsvps
    .filter((r) => r.attending === "yes")
    .reduce((sum, r) => sum + (r.guestCount || 1), 0);

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl text-gold-light">RSVP Guest Management</h1>
          <p className="mt-1 text-sm text-ivory/60">
            Realtime guest responses submitted via the public invitation website
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 rounded border border-gold/40 bg-gold/10 px-4 py-2 text-xs label-caps text-gold-light hover:bg-gold/20 transition-colors"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-5">
          <p className="label-caps text-gold-light text-xs">Total Submissions</p>
          <p className="mt-2 font-display text-3xl text-ivory">{rsvps.length}</p>
        </div>

        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-5">
          <p className="label-caps text-emerald-400 text-xs">Attending Guests Headcount</p>
          <p className="mt-2 font-display text-3xl text-emerald-300">{totalAttendingGuests}</p>
        </div>

        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-5">
          <p className="label-caps text-rose-400 text-xs">Regrets</p>
          <p className="mt-2 font-display text-3xl text-rose-300">
            {rsvps.filter((r) => r.attending === "no").length}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-gold/15 pb-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold/60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guest by name…"
            className="w-full rounded border border-gold/30 bg-maroon-deep/30 pl-10 pr-4 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {(["all", "yes", "no"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterState(st)}
              className={`px-3 py-1.5 rounded text-xs label-caps transition-colors ${
                filterState === st
                  ? "bg-gold text-maroon-deep font-medium"
                  : "bg-nearblack border border-gold/30 text-ivory/70 hover:text-ivory"
              }`}
            >
              {st === "all" ? "All RSVPs" : st === "yes" ? "Attending" : "Regrets"}
            </button>
          ))}
        </div>
      </div>

      {/* Guest Table */}
      <div className="rounded-lg border border-gold/25 bg-nearblack/60 overflow-hidden">
        {filteredRSVPs.length === 0 ? (
          <p className="py-12 text-center text-sm text-ivory/50 italic">
            No guest responses match your current filter.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gold/20 bg-maroon-deep/40 label-caps text-[0.65rem] text-gold-light">
                <tr>
                  <th className="px-5 py-3">Guest Name</th>
                  <th className="px-5 py-3">Attending</th>
                  <th className="px-5 py-3">Headcount</th>
                  <th className="px-5 py-3">Message</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/10">
                {filteredRSVPs.map((r) => (
                  <tr key={r.id} className="hover:bg-gold/5 transition-colors">
                    <td className="px-5 py-4 font-medium text-ivory">{r.name}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs label-caps ${
                          r.attending === "yes"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                        }`}
                      >
                        {r.attending === "yes" ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" /> Yes
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3 w-3" /> Regret
                          </>
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-ivory/80 font-display text-base">
                      {r.guestCount}
                    </td>
                    <td className="px-5 py-4 text-ivory/70 italic max-w-xs truncate">
                      {r.message || "—"}
                    </td>
                    <td className="px-5 py-4 text-xs text-ivory/50">
                      {new Date(r.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => handleDelete(r.id!, r.name)}
                        className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded"
                        title="Delete RSVP"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
