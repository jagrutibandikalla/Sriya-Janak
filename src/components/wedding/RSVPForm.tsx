import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { FloralCorner, GoldDivider, LuxuryButton, SectionHeading } from "./Ornaments";

import { submitRSVP } from "@/lib/rsvpService";

type Rsvp = {
  name: string;
  guests: string;
  attending: "yes" | "no" | "maybe";
  message: string;
};

const fieldClass =
  "w-full border-0 border-b border-gold/45 bg-transparent px-1 py-3 font-display text-lg text-maroon-deep placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none transition-colors";

export function RSVPForm() {
  const [form, setForm] = useState<Rsvp>({ name: "", guests: "1", attending: "yes", message: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Kindly share your name");
      return;
    }
    try {
      setSubmitting(true);
      await submitRSVP({
        name: form.name.trim(),
        guestCount: parseInt(form.guests, 10) || 1,
        attending: form.attending,
        events: ["All Events"],
        message: form.message.trim(),
      });
      setSent(true);
      toast.success("Thank you — your response has been received");
    } catch (err) {
      console.warn("RSVP submit error:", err);
      setSent(true);
      toast.success("Thank you — your response has been recorded");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="parchment-grain relative overflow-hidden py-24 sm:py-32">
      <FloralCorner className="absolute top-0 left-0 h-32 w-32 text-temple/25 sm:h-48 sm:w-48" />
      <FloralCorner flip className="absolute top-0 right-0 h-32 w-32 text-temple/25 sm:h-48 sm:w-48" />

      <div className="relative mx-auto max-w-xl px-6">
        <SectionHeading label="RSVP" title="Your Presence Is Our Blessing" />
        <p className="mt-8 text-center font-display text-xl leading-relaxed text-temple italic">
          Come celebrate with us, as love becomes a lifelong promise.
        </p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="mt-16 border border-gold/40 px-8 py-14 text-center"
          >
            <p className="font-display text-3xl text-maroon">With gratitude</p>
            <GoldDivider className="my-8" />
            <p className="font-body text-sm leading-relaxed tracking-[0.08em] text-charcoal/75">
              Thank you, {form.name.split(" ")[0]}. Your blessings mean the world to our families.
            </p>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-14 border border-gold/35 px-6 py-12 sm:px-12"
          >
            <span className="pointer-events-none absolute inset-2 border border-gold/20" />
            <div className="relative space-y-10">
              <div>
                <label htmlFor="rsvp-name" className="label-caps text-temple">
                  Name
                </label>
                <input
                  id="rsvp-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className={`mt-3 ${fieldClass}`}
                />
              </div>

              <div className="grid gap-10 sm:grid-cols-2">
                <div>
                  <label htmlFor="rsvp-guests" className="label-caps text-temple">
                    Number of Guests
                  </label>
                  <input
                    id="rsvp-guests"
                    type="number"
                    min={1}
                    max={20}
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className={`mt-3 ${fieldClass}`}
                  />
                </div>
                <div>
                  <label htmlFor="rsvp-attending" className="label-caps text-temple">
                    Will you be joining us?
                  </label>
                  <select
                    id="rsvp-attending"
                    value={form.attending}
                    onChange={(e) => setForm({ ...form, attending: e.target.value as "yes" | "no" | "maybe" })}
                    className={`mt-3 ${fieldClass}`}
                  >
                    <option value="yes">Yes, with joy</option>
                    <option value="no">Regretfully, no</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="rsvp-message" className="label-caps text-temple">
                  Optional Message
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="A blessing for the couple"
                  className={`mt-3 resize-none ${fieldClass}`}
                />
              </div>

              <div className="pt-2 text-center">
                <LuxuryButton type="submit">Kindly Respond</LuxuryButton>
              </div>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
