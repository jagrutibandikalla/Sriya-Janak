import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useWeddingData } from "@/lib/useWeddingData";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { photos as defaultPhotos } from "@/data/wedding";
import { toast } from "sonner";
import { FolderOpen, Upload, Copy, Check, Filter } from "lucide-react";

export const Route = createFileRoute("/admin/media")({
  component: AdminMediaCMS,
});

type MediaItem = {
  id: string;
  url: string;
  name: string;
  category: string;
};

export function AdminMediaCMS() {
  const data = useWeddingData();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [filterCat, setFilterCat] = useState("All");

  // Collect all known project assets
  const mediaList: MediaItem[] = [
    { id: "1", url: defaultPhotos.awww, name: "Engagement Stage (awww.jpg)", category: "Hero & Couple" },
    { id: "2", url: defaultPhotos.yay, name: "Sriya Golden Saree (yay.jpg)", category: "Bride" },
    { id: "3", url: defaultPhotos.mesmarizing, name: "Silhouetted Golden Light (mesmarizing.jpg)", category: "Groom & Couple" },
    { id: "4", url: defaultPhotos.hey, name: "Under Arch (hey.jpg)", category: "Couple" },
    { id: "5", url: defaultPhotos.ring, name: "Hand Reach / Pellikuthuru (ring.jpg)", category: "Pellikuthuru" },
    { id: "6", url: defaultPhotos.aMoment, name: "Ring Ceremony (a_moment.jpg)", category: "Events" },
    { id: "7", url: defaultPhotos.wedding, name: "Chandelier Wedding (wedding.jpg)", category: "Wedding" },
    { id: "8", url: defaultPhotos.fam, name: "Both Families (fam.jpg)", category: "Family" },
    { id: "9", url: defaultPhotos.yes, name: "Quiet Golden Moment (yes.jpg)", category: "Couple" },
    { id: "10", url: defaultPhotos.ganesha, name: "Sacred Ganesha Idol (ganesha.png)", category: "Ganesha" },
    { id: "11", url: defaultPhotos.monogram, name: "S & J Monogram Logo (monogram.png)", category: "Branding" },
  ];

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("Image URL copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleUpload = async (file: File) => {
    try {
      setUploading(true);
      const res = await uploadToCloudinary(file, "media_library");
      toast.success("Uploaded to Cloudinary! URL copied to clipboard.");
      navigator.clipboard.writeText(res.secure_url);
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const filtered =
    filterCat === "All" ? mediaList : mediaList.filter((m) => m.category.includes(filterCat));

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl text-gold-light">Central Media Library</h1>
          <p className="mt-1 text-sm text-ivory/60">
            Browse, copy URLs, and upload Cloudinary assets for use across all CMS sections
          </p>
        </div>

        <label className="cursor-pointer inline-flex items-center gap-2 rounded border border-gold/40 bg-gold/10 px-4 py-2 text-xs label-caps text-gold-light hover:bg-gold/20 transition-colors">
          <Upload className="h-4 w-4" />
          {uploading ? "Uploading to Cloudinary…" : "Upload Asset to Cloudinary"}
          <input
            type="file"
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) handleUpload(e.target.files[0]);
            }}
          />
        </label>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-gold/15">
        <Filter className="h-3.5 w-3.5 text-gold" />
        {["All", "Hero", "Couple", "Bride", "Groom", "Pellikuthuru", "Family", "Branding"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1 rounded text-xs label-caps transition-colors ${
                filterCat === cat
                  ? "bg-gold text-maroon-deep font-medium"
                  : "bg-nearblack border border-gold/30 text-ivory/70 hover:text-ivory"
              }`}
            >
              {cat}
            </button>
          ),
        )}
      </div>

      {/* Media Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-lg border border-gold/25 bg-nearblack/60 p-4 space-y-3"
            >
              <div className="relative aspect-video overflow-hidden rounded border border-gold/30">
                <img src={item.url} alt={item.name} className="h-full w-full object-cover" />
                <span className="absolute bottom-2 left-2 rounded bg-nearblack/80 px-2 py-0.5 text-[0.65rem] label-caps text-gold">
                  {item.category}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="truncate pr-2">
                  <p className="font-medium text-xs text-ivory truncate">{item.name}</p>
                  <p className="text-[0.65rem] text-ivory/50 truncate">{item.url}</p>
                </div>

                <button
                  onClick={() => handleCopy(item.url, item.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs label-caps transition-all ${
                    isCopied
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-gold/10 text-gold-light border border-gold/30 hover:bg-gold/20"
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy URL
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
