import { motion } from "motion/react";
import { couple, families, photos } from "@/data/wedding";
import { FloatingPetals, GoldenHaze } from "./Particles";
import {
  FloralCorner,
  GoldDivider,
  LuxuryButton,
  PremiumBorder,
  SectionHeading,
  TempleArch,
  WeddingMonogram,
} from "./Ornaments";

export function SacredMoment() {
  const lines = [
    "Two hearts.",
    "Two families.",
    "One sacred promise.",
    "A promise for a lifetime.",
  ];
  return (
    <section
      id="wedding"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-nearblack"
    >
      {/* Ken Burns slow zoom on photo */}
      <motion.img
        src={photos.yes}
        alt="Sriya and Janak in a quiet golden moment"
        loading="lazy"
        initial={{ scale: 1.16 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 16, ease: "linear" }}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "55% 30%" }}
      />

      {/* Multi-layer atmospheric overlays */}
      <div className="absolute inset-0 bg-nearblack/50" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, color-mix(in oklab, var(--nearblack) 30%, transparent) 0%, transparent 18%, transparent 82%, color-mix(in oklab, var(--nearblack) 30%, transparent) 100%)",
        }}
        aria-hidden="true"
      />
      <GoldenHaze />
      <FloatingPetals count={18} kinds={["jasmine", "gold", "akshata"]} />



      {/* Temple arch frame */}
      <TempleArch className="pointer-events-none absolute inset-x-2 top-2 bottom-2 text-gold/12 sm:inset-x-12" />

      {/* Sacred text sequence */}
      <div className="relative z-10 px-6 py-28 text-center">
        {lines.map((l, i) => (
          <motion.p
            key={l}
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 2.2, delay: i * 1.2, ease: [0.16, 1, 0.3, 1] }}
            className={`font-display leading-tight ${
              i === lines.length - 1
                ? "mt-10 text-gold-foil text-[2.4rem] sm:text-5xl"
                : "text-2xl text-ivory sm:text-4xl"
            } ${i > 0 && i < lines.length - 1 ? "mt-6" : ""}`}
          >
            {l}
          </motion.p>
        ))}
      </div>
    </section>
  );
}

export function FinalInvitation() {
  return (
    <section className="relative overflow-hidden py-32 sm:py-48">
      {/* Photo texture background */}
      <img
        src={photos.ring}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        style={{ objectPosition: "50% 30%", filter: "sepia(20%)" }}
      />
      <div className="parchment-rich absolute inset-0 opacity-92" />

      {/* Decorative corners */}
      <FloralCorner className="absolute top-0 left-0 h-44 w-44 text-temple/28 sm:h-72 sm:w-72" />
      <FloralCorner flip className="absolute top-0 right-0 h-44 w-44 text-temple/28 sm:h-72 sm:w-72" />
      <FloralCorner className="absolute bottom-0 left-0 h-36 w-36 rotate-[-90deg] text-maroon/15 sm:h-56 sm:w-56" />
      <FloralCorner flip className="absolute right-0 bottom-0 h-36 w-36 rotate-90 text-maroon/15 sm:h-56 sm:w-56" />

      {/* Premium border */}
      <PremiumBorder className="pointer-events-none absolute inset-4 text-gold/22 sm:inset-10" />

      {/* Center glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, color-mix(in oklab, var(--champagne) 40%, transparent) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <SectionHeading label="Final Invitation" title="Your Presence Is Our Blessing" />

        <div className="mt-16 space-y-9">
          {families.closingMessage.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 22, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.8, delay: i * 0.35 }}
              className="font-display text-xl leading-relaxed text-charcoal/85 sm:text-2xl"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <WeddingMonogram className="mx-auto mt-20 h-48 w-44" />

        <GoldDivider className="mt-10" />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="mt-12"
        >
          <p className="font-display text-4xl text-maroon italic sm:text-5xl">Warm Regards</p>
          <div className="mt-9 space-y-2.5">
            {families.regards.map((n) => (
              <p
                key={n}
                className="font-heading text-sm tracking-[0.22em] text-maroon-deep uppercase sm:text-base"
              >
                {n}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ClosingScreen() {
  return (
    <footer className="relative overflow-hidden bg-maroon-deep py-32 text-center sm:py-44">
      <FloatingPetals count={14} kinds={["jasmine", "gold"]} />

      {/* Radial gold glow */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 28%, color-mix(in oklab, var(--gold) 16%, transparent) 0%, transparent 60%)",
        }}
      />



      {/* Decorative corners */}
      <FloralCorner className="absolute top-0 left-0 h-28 w-28 text-gold/15 sm:h-44 sm:w-44" />
      <FloralCorner flip className="absolute top-0 right-0 h-28 w-28 text-gold/15 sm:h-44 sm:w-44" />

      <div className="relative mx-auto max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8 }}
        >
          <div className="relative mx-auto w-fit">
            <div
              className="absolute inset-[-20%] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, color-mix(in oklab, var(--amber) 40%, transparent) 0%, transparent 70%)",
                filter: "blur(10px)",
              }}
              aria-hidden="true"
            />
            <img
              src={photos.ganesha}
              alt="Lord Ganesha"
              className="relative mx-auto h-16 w-16 rounded-full object-cover object-top sm:h-18 sm:w-18 border border-gold/40 shadow-[0_0_20px_rgba(201,168,76,0.3)]"
            />
          </div>
          <p className="mt-6 font-heading text-xs tracking-[0.36em] text-gold-light">
            {couple.invocation}
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, delay: 0.2 }}
          className="mt-12 font-display text-[2rem] leading-tight sm:text-5xl"
        >
          <span className="text-gold-foil block">{couple.bride.name}</span>
          <span className="my-3 block font-heading text-lg text-ivory/55">&amp;</span>
          <span className="text-gold-foil block">{couple.groom.name}</span>
        </motion.h2>

        <p className="mt-9 font-heading text-lg tracking-[0.3em] text-ivory/80">27 · 08 · 2026</p>
        <GoldDivider className="mt-10" tone="ivory" />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.4 }}
          className="mt-12 font-display text-xl text-ivory/78 italic"
        >
          Thank you for being part of our celebration.
        </motion.p>

        <div className="mt-14">
          <LuxuryButton
            variant="outline"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              window.setTimeout(() => window.location.reload(), 700);
            }}
          >
            Revisit Our Celebration
          </LuxuryButton>
        </div>
      </div>
    </footer>
  );
}
