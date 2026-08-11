import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useWeddingData, updateWeddingPath } from "@/lib/useWeddingData";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { toast } from "sonner";
import { Image as ImageIcon, Upload, Plus, Trash2, Save, Tag } from "lucide-react";

export const Route = createFileRoute("/admin/gallery")({
  component: AdminGalleryCMS,
});

type GalleryItem = {
  src: string;
  alt: string;
  span?: "tall" | "wide";
  category?: string;
};

const CATEGORIES = ["Couple", "Engagement", "Pellikuthuru", "Family", "Wedding", "Celebration"];

function AdminGalleryCMS() {
  const data = useWeddingData();
  const [gallery, setGallery] = useState<GalleryItem[]>(data.gallery as GalleryItem[]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>("All");

  useEffect(() => {
    if (!data.loading) {
      setGallery(data.gallery as GalleryItem[]);
    }
  }, [data.loading, data.gallery]);

  const handleSave = async () => {
    try {
      setSaving(true);
      await updateWeddingPath("gallery", gallery);
      toast.success("Gallery photos updated successfully!");
    } catch (err) {
      toast.error("Failed to update gallery");
    } finally {
      setSaving(false);
    }
  };

  const handleUploadNew = async (file: File) => {
    try {
      setUploading(true);
      const res = await uploadToCloudinary(file, "gallery");
      const newItem: GalleryItem = {
        src: res.secure_url,
        alt: file.name.replace(/\.[^/.]+$/, "").replace(/_/g, " "),
        span: "tall",
        category: "Couple",
      };
      const updated = [newItem, ...gallery];
      setGallery(updated);
      toast.success("New image uploaded to gallery!");
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = (index: number) => {
    if (confirm("Remove this image from the gallery?")) {
      const updated = gallery.filter((_, i) => i !== index);
      setGallery(updated);
    }
  };

  const filteredGallery =
    filterCategory === "All" ? gallery : gallery.filter((item) => item.category === filterCategory);

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl text-gold-light">Gallery Manager</h1>
          <p className="mt-1 text-sm text-ivory/60">
            Upload, categorize, caption, and reorder public photographic moments
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 bg-gold/10 px-4 py-2 text-xs label-caps text-gold-light hover:bg-gold/20 transition-colors">
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading…" : "Upload New Photo"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleUploadNew(e.target.files[0]);
              }}
            />
          </label>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-gold/15">
        <span className="text-xs label-caps text-gold-light mr-2">Filter by Category:</span>
        {["All", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1 rounded text-xs label-caps transition-colors ${
              filterCategory === cat
                ? "bg-gold text-maroon-deep font-medium"
                : "bg-nearblack border border-gold/30 text-ivory/70 hover:text-ivory"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredGallery.map((item, originalIndex) => (
          <div
            key={item.src + originalIndex}
            className="rounded-lg border border-gold/25 bg-nearblack/60 p-4 space-y-3"
          >
            <div className="relative aspect-square overflow-hidden rounded border border-gold/30">
              <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
              <button
                onClick={() => handleDelete(originalIndex)}
                className="absolute top-2 right-2 p-1.5 rounded bg-nearblack/80 text-rose-400 hover:text-rose-300 transition-colors"
                title="Remove photo"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block label-caps text-xs text-gold-light mb-1">Caption / Alt</label>
              <input
                type="text"
                value={item.alt}
                onChange={(e) => {
                  const updated = [...gallery];
                  updated[originalIndex]!.alt = e.target.value;
                  setGallery(updated);
                }}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3 py-1.5 text-xs text-ivory focus:border-gold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="block label-caps text-[0.65rem] text-gold-light mb-1">Grid Layout</label>
                <select
                  value={item.span || "tall"}
                  onChange={(e) => {
                    const updated = [...gallery];
                    updated[originalIndex]!.span = e.target.value as "tall" | "wide";
                    setGallery(updated);
                  }}
                  className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-2 py-1 text-xs text-ivory"
                >
                  <option value="tall">Tall Aspect</option>
                  <option value="wide">Wide Aspect</option>
                </select>
              </div>

              <div>
                <label className="block label-caps text-[0.65rem] text-gold-light mb-1">Category</label>
                <select
                  value={item.category || "Couple"}
                  onChange={(e) => {
                    const updated = [...gallery];
                    updated[originalIndex]!.category = e.target.value;
                    setGallery(updated);
                  }}
                  className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-2 py-1 text-xs text-ivory"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Save Changes */}
      <div className="flex justify-end pt-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 rounded bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-8 py-3.5 font-heading text-sm uppercase tracking-[0.2em] text-maroon-deep font-medium hover:brightness-110 disabled:opacity-50 transition-all shadow-lg"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving Gallery…" : "Save Gallery Changes"}
        </button>
      </div>
    </div>
  );
}
