import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { useWeddingData, updateWeddingPath, type CoupleData, type PellikuthuruData } from "@/lib/useWeddingData";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { toast } from "sonner";
import { Heart, Upload, Save, User, Sparkles } from "lucide-react";

export const Route = createFileRoute("/admin/couple")({
  component: AdminCoupleCMS,
});

function AdminCoupleCMS() {
  const data = useWeddingData();
  const [couple, setCouple] = useState<CoupleData>(data.couple);
  const [pellikuthuru, setPellikuthuru] = useState<PellikuthuruData>(data.pellikuthuru);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!data.loading) {
      setCouple(data.couple);
      setPellikuthuru(data.pellikuthuru);
    }
  }, [data.loading, data.couple, data.pellikuthuru]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateWeddingPath("couple", couple);
      await updateWeddingPath("pellikuthuru", pellikuthuru);
      toast.success("Couple & Pellikuthuru sections updated!");
    } catch (err) {
      toast.error("Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (
    file: File,
    target: "bride" | "groom" | "pellikuthuru",
  ) => {
    try {
      const res = await uploadToCloudinary(file, "couple");
      if (target === "bride") {
        setCouple((prev) => ({ ...prev, bride: { ...prev.bride, photo: res.secure_url } }));
      } else if (target === "groom") {
        setCouple((prev) => ({ ...prev, groom: { ...prev.groom, photo: res.secure_url } }));
      } else if (target === "pellikuthuru") {
        setPellikuthuru((prev) => ({ ...prev, image: res.secure_url }));
      }
      toast.success("Photo uploaded to Cloudinary!");
    } catch (err) {
      toast.error("Upload failed");
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl text-gold-light">Couple &amp; Pellikuthuru CMS</h1>
        <p className="mt-1 text-sm text-ivory/60">
          Manage Bride, Groom, Couple Story, and Pellikuthuru celebration content
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Bride & Groom Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Bride */}
          <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-4">
            <h3 className="font-display text-xl text-gold-light flex items-center gap-2">
              <User className="h-5 w-5 text-gold" /> The Bride — Hamsini Sriya Reddy
            </h3>

            <div>
              <label className="block label-caps text-gold-light mb-1">Bride Name</label>
              <input
                type="text"
                value={couple.bride.name}
                onChange={(e) =>
                  setCouple({ ...couple, bride: { ...couple.bride, name: e.target.value } })
                }
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-1">Education / Subtitle</label>
              <input
                type="text"
                value={couple.bride.detail}
                onChange={(e) =>
                  setCouple({ ...couple, bride: { ...couple.bride, detail: e.target.value } })
                }
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-1">Bride Photo URL</label>
              <input
                type="text"
                value={couple.bride.photo}
                onChange={(e) =>
                  setCouple({ ...couple, bride: { ...couple.bride, photo: e.target.value } })
                }
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
              />
              <label className="mt-2 cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/15">
                <Upload className="h-3.5 w-3.5" /> Upload Bride Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) handleUpload(e.target.files[0], "bride");
                  }}
                />
              </label>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden rounded border border-gold/30">
              <img
                src={couple.bride.photo}
                alt="Bride"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Groom */}
          <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-4">
            <h3 className="font-display text-xl text-gold-light flex items-center gap-2">
              <User className="h-5 w-5 text-gold" /> The Groom — S. V. Janak Reddy
            </h3>

            <div>
              <label className="block label-caps text-gold-light mb-1">Groom Name</label>
              <input
                type="text"
                value={couple.groom.name}
                onChange={(e) =>
                  setCouple({ ...couple, groom: { ...couple.groom, name: e.target.value } })
                }
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-1">Education / Subtitle</label>
              <input
                type="text"
                value={couple.groom.detail}
                onChange={(e) =>
                  setCouple({ ...couple, groom: { ...couple.groom, detail: e.target.value } })
                }
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-1">Groom Photo URL</label>
              <input
                type="text"
                value={couple.groom.photo}
                onChange={(e) =>
                  setCouple({ ...couple, groom: { ...couple.groom, photo: e.target.value } })
                }
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
              />
              <label className="mt-2 cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/15">
                <Upload className="h-3.5 w-3.5" /> Upload Groom Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) handleUpload(e.target.files[0], "groom");
                  }}
                />
              </label>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden rounded border border-gold/30">
              <img
                src={couple.groom.photo}
                alt="Groom"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Pellikuthuru Section */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-6">
          <h3 className="font-display text-xl text-gold-light flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-gold" /> Pellikuthuru Celebration
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label className="block label-caps text-gold-light mb-1">Title</label>
                <input
                  type="text"
                  value={pellikuthuru.title}
                  onChange={(e) => setPellikuthuru({ ...pellikuthuru, title: e.target.value })}
                  className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block label-caps text-gold-light mb-1">Invitation Message</label>
                <textarea
                  rows={2}
                  value={pellikuthuru.message}
                  onChange={(e) => setPellikuthuru({ ...pellikuthuru, message: e.target.value })}
                  className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block label-caps text-gold-light mb-1">Date</label>
                  <input
                    type="text"
                    value={`${pellikuthuru.dateNum} ${pellikuthuru.month} ${pellikuthuru.year}`}
                    onChange={(e) => {
                      const parts = e.target.value.split(" ");
                      setPellikuthuru({
                        ...pellikuthuru,
                        dateNum: parts[0] || "26",
                        month: parts[1] || "Aug",
                        year: parts[2] || "2026",
                      });
                    }}
                    className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3 py-1.5 text-xs text-ivory"
                  />
                </div>
                <div>
                  <label className="block label-caps text-gold-light mb-1">Time</label>
                  <input
                    type="text"
                    value={pellikuthuru.time}
                    onChange={(e) => setPellikuthuru({ ...pellikuthuru, time: e.target.value })}
                    className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3 py-1.5 text-xs text-ivory"
                  />
                </div>
              </div>

              <div>
                <label className="block label-caps text-gold-light mb-1">Venue</label>
                <input
                  type="text"
                  value={pellikuthuru.venueName}
                  onChange={(e) => setPellikuthuru({ ...pellikuthuru, venueName: e.target.value })}
                  className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block label-caps text-gold-light mb-1">Pellikuthuru Photo URL</label>
                <input
                  type="text"
                  value={pellikuthuru.image}
                  onChange={(e) => setPellikuthuru({ ...pellikuthuru, image: e.target.value })}
                  className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory focus:border-gold focus:outline-none"
                />
                <label className="mt-2 cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/15">
                  <Upload className="h-3.5 w-3.5" /> Upload Pellikuthuru Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) handleUpload(e.target.files[0], "pellikuthuru");
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden rounded border border-gold/30">
              <img
                src={pellikuthuru.image}
                alt="Pellikuthuru Preview"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-8 py-3.5 font-heading text-sm uppercase tracking-[0.2em] text-maroon-deep font-medium hover:brightness-110 disabled:opacity-50 transition-all shadow-lg"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving…" : "Save Couple & Pellikuthuru"}
          </button>
        </div>
      </form>
    </div>
  );
}
