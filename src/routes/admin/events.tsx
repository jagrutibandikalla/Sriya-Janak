import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { useWeddingData, updateWeddingPath } from "@/lib/useWeddingData";
import { uploadToCloudinary } from "@/lib/cloudinary";
import type { WeddingEvent } from "@/data/wedding";
import { toast } from "sonner";
import { CalendarDays, Plus, Trash2, Save, Upload, Edit3, X } from "lucide-react";

export const Route = createFileRoute("/admin/events")({
  component: AdminEventsCMS,
});

function AdminEventsCMS() {
  const data = useWeddingData();
  const [eventsList, setEventsList] = useState<WeddingEvent[]>(data.events);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!data.loading) {
      setEventsList(data.events);
    }
  }, [data.loading, data.events]);

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      await updateWeddingPath("events", eventsList);
      toast.success("All wedding events saved to database!");
    } catch (err) {
      toast.error("Failed to save events");
    } finally {
      setSaving(false);
    }
  };

  const handleAddEvent = () => {
    const nextNum = (eventsList.length + 1).toString().padStart(2, "0");
    const newEvent: WeddingEvent = {
      index: nextNum,
      title: "New Celebration Event",
      subtitle: "Event Subtitle",
      message: "You are cordially invited to celebrate with us",
      day: "Friday",
      dateNum: "28",
      month: "Aug",
      year: "2026",
      time: "06:00 PM onwards",
      venueName: "Grand Convention",
      venueAddress: "Hyderabad",
      dresscode: "Traditional",
      image: eventsList[0]?.image || "/images/wedding.jpg",
      imagePosition: "50% 30%",
      mood: "sacred",
      mapQuery: "Hyderabad",
    };
    const updated = [...eventsList, newEvent];
    setEventsList(updated);
    setEditingIndex(updated.length - 1);
  };

  const handleDeleteEvent = (index: number) => {
    if (confirm("Are you sure you want to delete this event?")) {
      const updated = eventsList.filter((_, i) => i !== index);
      setEventsList(updated);
      if (editingIndex === index) setEditingIndex(null);
    }
  };

  const handleImageUpload = async (file: File, eventIndex: number) => {
    try {
      const res = await uploadToCloudinary(file, "events");
      const updated = [...eventsList];
      updated[eventIndex]!.image = res.secure_url;
      setEventsList(updated);
      toast.success("Event cover photo uploaded!");
    } catch (err) {
      toast.error("Upload failed");
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-gold-light">Wedding Events CMS</h1>
          <p className="mt-1 text-sm text-ivory/60">
            Add, edit, reorder, or delete celebration events (Sundowner, Taal &amp; Tunes, Pellikuthuru, Wedding)
          </p>
        </div>
        <button
          onClick={handleAddEvent}
          className="flex items-center gap-2 rounded border border-gold/40 bg-gold/10 px-4 py-2 text-xs label-caps text-gold-light hover:bg-gold/20 transition-colors"
        >
          <Plus className="h-4 w-4" /> Add Event
        </button>
      </div>

      {/* List of Events */}
      <div className="space-y-6">
        {eventsList.map((e, idx) => {
          const isEditing = editingIndex === idx;
          return (
            <div
              key={e.index + idx}
              className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-6 transition-all"
            >
              <div className="flex items-center justify-between border-b border-gold/15 pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl text-gold-light">Chapter {e.index}</span>
                  <h3 className="font-display text-xl text-ivory">{e.title}</h3>
                  <span className="label-caps text-xs text-gold-light/60">
                    {e.day}, {e.dateNum} {e.month} {e.year}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingIndex(isEditing ? null : idx)}
                    className="flex items-center gap-1 text-xs label-caps text-gold-light hover:text-gold px-3 py-1 rounded bg-gold/10"
                  >
                    {isEditing ? <X className="h-3.5 w-3.5" /> : <Edit3 className="h-3.5 w-3.5" />}
                    {isEditing ? "Close" : "Edit Event"}
                  </button>
                  <button
                    onClick={() => handleDeleteEvent(idx)}
                    className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded"
                    title="Delete event"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Editing Form */}
              {isEditing ? (
                <div className="grid gap-6 md:grid-cols-2 pt-2">
                  <div className="space-y-4">
                    <div>
                      <label className="block label-caps text-gold-light mb-1">Event Title</label>
                      <input
                        type="text"
                        value={e.title}
                        onChange={(ev) => {
                          const updated = [...eventsList];
                          updated[idx]!.title = ev.target.value;
                          setEventsList(updated);
                        }}
                        className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block label-caps text-gold-light mb-1">Subtitle</label>
                      <input
                        type="text"
                        value={e.subtitle || ""}
                        onChange={(ev) => {
                          const updated = [...eventsList];
                          updated[idx]!.subtitle = ev.target.value;
                          setEventsList(updated);
                        }}
                        className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block label-caps text-gold-light mb-1">Message</label>
                      <textarea
                        rows={2}
                        value={e.message}
                        onChange={(ev) => {
                          const updated = [...eventsList];
                          updated[idx]!.message = ev.target.value;
                          setEventsList(updated);
                        }}
                        className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <div>
                        <label className="block label-caps text-gold-light mb-1">Day</label>
                        <input
                          type="text"
                          value={e.day}
                          onChange={(ev) => {
                            const updated = [...eventsList];
                            updated[idx]!.day = ev.target.value;
                            setEventsList(updated);
                          }}
                          className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-2.5 py-1.5 text-xs text-ivory"
                        />
                      </div>
                      <div>
                        <label className="block label-caps text-gold-light mb-1">Date</label>
                        <input
                          type="text"
                          value={e.dateNum}
                          onChange={(ev) => {
                            const updated = [...eventsList];
                            updated[idx]!.dateNum = ev.target.value;
                            setEventsList(updated);
                          }}
                          className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-2.5 py-1.5 text-xs text-ivory"
                        />
                      </div>
                      <div>
                        <label className="block label-caps text-gold-light mb-1">Month</label>
                        <input
                          type="text"
                          value={e.month}
                          onChange={(ev) => {
                            const updated = [...eventsList];
                            updated[idx]!.month = ev.target.value;
                            setEventsList(updated);
                          }}
                          className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-2.5 py-1.5 text-xs text-ivory"
                        />
                      </div>
                      <div>
                        <label className="block label-caps text-gold-light mb-1">Year</label>
                        <input
                          type="text"
                          value={e.year}
                          onChange={(ev) => {
                            const updated = [...eventsList];
                            updated[idx]!.year = ev.target.value;
                            setEventsList(updated);
                          }}
                          className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-2.5 py-1.5 text-xs text-ivory"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block label-caps text-gold-light mb-1">Time</label>
                        <input
                          type="text"
                          value={e.time}
                          onChange={(ev) => {
                            const updated = [...eventsList];
                            updated[idx]!.time = ev.target.value;
                            setEventsList(updated);
                          }}
                          className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3 py-2 text-sm text-ivory"
                        />
                      </div>
                      <div>
                        <label className="block label-caps text-gold-light mb-1">Dresscode</label>
                        <input
                          type="text"
                          value={e.dresscode}
                          onChange={(ev) => {
                            const updated = [...eventsList];
                            updated[idx]!.dresscode = ev.target.value;
                            setEventsList(updated);
                          }}
                          className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3 py-2 text-sm text-ivory"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block label-caps text-gold-light mb-1">Venue Name</label>
                      <input
                        type="text"
                        value={e.venueName}
                        onChange={(ev) => {
                          const updated = [...eventsList];
                          updated[idx]!.venueName = ev.target.value;
                          setEventsList(updated);
                        }}
                        className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory"
                      />
                    </div>

                    <div>
                      <label className="block label-caps text-gold-light mb-1">Venue Address</label>
                      <input
                        type="text"
                        value={e.venueAddress}
                        onChange={(ev) => {
                          const updated = [...eventsList];
                          updated[idx]!.venueAddress = ev.target.value;
                          setEventsList(updated);
                        }}
                        className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory"
                      />
                    </div>
                  </div>

                  {/* Cover Photo */}
                  <div className="space-y-4">
                    <div>
                      <label className="block label-caps text-gold-light mb-1">Cover Image URL</label>
                      <input
                        type="text"
                        value={e.image}
                        onChange={(ev) => {
                          const updated = [...eventsList];
                          updated[idx]!.image = ev.target.value;
                          setEventsList(updated);
                        }}
                        className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory"
                      />
                      <label className="mt-2 cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/15">
                        <Upload className="h-3.5 w-3.5" /> Upload Cover Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(ev) => {
                            if (ev.target.files?.[0]) handleImageUpload(ev.target.files[0], idx);
                          }}
                        />
                      </label>
                    </div>

                    <div className="relative aspect-video overflow-hidden rounded border border-gold/30">
                      <img
                        src={e.image}
                        alt={e.title}
                        className="h-full w-full object-cover"
                        style={{ objectPosition: e.imagePosition }}
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center gap-2 rounded bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-8 py-3.5 font-heading text-sm uppercase tracking-[0.2em] text-maroon-deep font-medium hover:brightness-110 disabled:opacity-50 transition-all shadow-lg"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving Events…" : "Save All Events"}
        </button>
      </div>
    </div>
  );
}
