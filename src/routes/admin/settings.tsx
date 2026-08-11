import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { useWeddingData, updateWeddingPath, type WeddingSettings } from "@/lib/useWeddingData";
import { toast } from "sonner";
import { Sliders, Save, Users } from "lucide-react";

export const Route = createFileRoute("/admin/settings")({
  component: AdminSettingsCMS,
});

function AdminSettingsCMS() {
  const data = useWeddingData();
  const [settings, setSettings] = useState<WeddingSettings>(data.settings);
  const [family, setFamily] = useState(data.family);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!data.loading) {
      setSettings(data.settings);
      setFamily(data.family);
    }
  }, [data.loading, data.settings, data.family]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateWeddingPath("settings", settings);
      await updateWeddingPath("family", family);
      toast.success("Wedding settings and family details updated!");
    } catch (err) {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl text-gold-light">Wedding Settings &amp; Family CMS</h1>
        <p className="mt-1 text-sm text-ivory/60">
          Manage general wedding metadata, family hosts, and invitation wording
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* General Settings */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-6">
          <h3 className="font-display text-xl text-gold-light flex items-center gap-2">
            <Sliders className="h-5 w-5 text-gold" /> General Invitation Metadata
          </h3>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="block label-caps text-gold-light mb-1">Invocation Text</label>
              <input
                type="text"
                value={settings.invocation}
                onChange={(e) => setSettings({ ...settings, invocation: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-1">Tagline</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <label className="block label-caps text-gold-light mb-1">Wedding Date Label</label>
              <input
                type="text"
                value={settings.weddingDateLabel}
                onChange={(e) => setSettings({ ...settings, weddingDateLabel: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-1">Sumuhurtham Wording</label>
              <input
                type="text"
                value={settings.sumuhurtham}
                onChange={(e) => setSettings({ ...settings, sumuhurtham: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory"
              />
            </div>

            <div>
              <label className="block label-caps text-gold-light mb-1">City</label>
              <input
                type="text"
                value={settings.city}
                onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2 text-sm text-ivory"
              />
            </div>
          </div>
        </div>

        {/* Family Details */}
        <div className="rounded-lg border border-gold/25 bg-nearblack/60 p-6 space-y-6">
          <h3 className="font-display text-xl text-gold-light flex items-center gap-2">
            <Users className="h-5 w-5 text-gold" /> Family Hosts &amp; Lineage
          </h3>

          <div>
            <label className="block label-caps text-gold-light mb-1">Host Parents Line</label>
            <input
              type="text"
              value={family.hostsLine}
              onChange={(e) => setFamily({ ...family, hostsLine: e.target.value })}
              className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block label-caps text-gold-light mb-1">Groom Parents Note</label>
            <input
              type="text"
              value={family.groomParents}
              onChange={(e) => setFamily({ ...family, groomParents: e.target.value })}
              className="w-full rounded border border-gold/30 bg-maroon-deep/30 px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded bg-gradient-to-r from-gold-deep via-gold to-gold-deep px-8 py-3.5 font-heading text-sm uppercase tracking-[0.2em] text-maroon-deep font-medium hover:brightness-110 disabled:opacity-50 transition-all shadow-lg"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving Settings…" : "Save All Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
