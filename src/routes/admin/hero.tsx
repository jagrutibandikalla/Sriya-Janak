import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { useWeddingData, updateWeddingPath, type HeroData } from "@/lib/useWeddingData";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { toast } from "sonner";
import { Sparkles, Upload, Save, Image as ImageIcon, Video } from "lucide-react";

export const Route = createFileRoute("/admin/hero")({
  component: AdminHeroCMS,
});

function AdminHeroCMS() {
  const data = useWeddingData();
  const [form, setForm] = useState<HeroData>(data.hero);
  const [saving, setSaving] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingGanesha, setUploadingGanesha] = useState(false);

  useEffect(() => {
    if (!data.loading) {
      setForm(data.hero);
    }
  }, [data.loading, data.hero]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateWeddingPath("hero", form);
      toast.success("Hero & Ganesha section updated successfully!");
    } catch (err: any) {
      console.error("Save hero error:", err);
      toast.error("Failed to update Hero section");
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (
    file: File,
    field: "heroImage" | "ganeshaImage" | "heroVideoUrl",
  ) => {
    try {
      if (field === "heroImage") setUploadingHero(true);
      if (field === "ganeshaImage") setUploadingGanesha(true);

      const res = await uploadToCloudinary(file, "hero");
      setForm((prev) => ({ ...prev, [field]: res.secure_url }));
      toast.success("File uploaded to Cloudinary successfully!");
    } catch (err) {
      toast.error("File upload failed");
    } finally {
      setUploadingHero(false);
      setUploadingGanesha(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl text-gold-light">Hero &amp; Ganesha CMS</h1>
        <p className="mt-1 text-sm text-ivory/60">
          Manage the opening Ganesha blessing screen and main full-frame couple hero section
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Main Hero Visuals */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-6">
          <h3 className="font-display text-xl text-gold-light flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-gold" /> Main Couple Hero Photograph
          </h3>

          <div className="grid gap-6 md:grid-cols-2 items-start">
            <div className="space-y-3">
              <label className="block label-caps text-gold-light">Hero Couple Image URL</label>
              <input
                type="text"
                value={form.heroImage}
                onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              />
              <div className="flex items-center gap-3 pt-1">
                <label className="cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/15 transition-colors">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingHero ? "Uploading…" : "Upload New Hero Photo"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) handleFileUpload(e.target.files[0], "heroImage");
                    }}
                  />
                </label>
              </div>
            </div>

            {/* Preview */}
            <div className="relative aspect-video overflow-hidden rounded border border-gold/30">
              <img
                src={form.heroImage}
                alt="Hero Preview"
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute bottom-2 left-2 rounded bg-nearblack/80 px-2 py-1 text-[0.65rem] label-caps text-gold">
                Full-Frame Couple Preview
              </span>
            </div>
          </div>

          {/* Hero Video (Optional) */}
          <div className="space-y-3 pt-4 border-t border-gold/15">
            <label className="block label-caps text-gold-light flex items-center gap-2">
              <Video className="h-4 w-4 text-gold" /> Hero Video URL (Optional MP4)
            </label>
            <input
              type="text"
              value={form.heroVideoUrl || ""}
              onChange={(e) => setForm({ ...form, heroVideoUrl: e.target.value })}
              placeholder="/videos/hero-cinematic.mp4 or Cloudinary Video URL"
              className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Ganesha Blessing Visual */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-6">
          <h3 className="font-display text-xl text-gold-light flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-gold" /> Ganesha Blessing Visual
          </h3>

          <div className="grid gap-6 md:grid-cols-2 items-center">
            <div className="space-y-3">
              <label className="block label-caps text-gold-light">Ganesha Image URL</label>
              <input
                type="text"
                value={form.ganeshaImage}
                onChange={(e) => setForm({ ...form, ganeshaImage: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              />
              <label className="cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 px-3 py-1.5 text-xs text-gold-light hover:bg-gold/15 transition-colors">
                <Upload className="h-3.5 w-3.5" />
                {uploadingGanesha ? "Uploading…" : "Upload Ganesha Photo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) handleFileUpload(e.target.files[0], "ganeshaImage");
                  }}
                />
              </label>
            </div>

            <div className="flex justify-center py-2">
              <img
                src={form.ganeshaImage}
                alt="Ganesha Preview"
                className="h-28 w-28 rounded-full object-cover border border-gold/50 shadow-[0_0_25px_rgba(201,168,76,0.3)]"
              />
            </div>
          </div>
        </div>

        {/* Wording & Names */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-6">
          <h3 className="font-display text-xl text-gold-light">Hero Invitation Text</h3>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="block label-caps text-gold-light mb-2">Bride Name</label>
              <input
                type="text"
                value={form.brideName}
                onChange={(e) => setForm({ ...form, brideName: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-2">Groom Name</label>
              <input
                type="text"
                value={form.groomName}
                onChange={(e) => setForm({ ...form, groomName: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block label-caps text-gold-light mb-2">Invitation Subheading</label>
            <textarea
              rows={2}
              value={form.subheading}
              onChange={(e) => setForm({ ...form, subheading: e.target.value })}
              className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block label-caps text-gold-light mb-2">Date Display Text</label>
            <input
              type="text"
              value={form.dateText}
              onChange={(e) => setForm({ ...form, dateText: e.target.value })}
              className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            />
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
            {saving ? "Saving Changes…" : "Save Hero Content"}
          </button>
        </div>
      </form>
    </div>
  );
}
