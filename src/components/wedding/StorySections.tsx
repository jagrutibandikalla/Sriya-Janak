import { motion } from "motion/react";
import { couple, families, photos } from "@/data/wedding";
import { FloralCorner, GoldDivider, PremiumBorder, SectionHeading, WeddingMonogram } from "./Ornaments";
import { useWeddingData } from "@/lib/useWeddingData";

// Shared reveal variant
const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const blurReveal = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function SacredIntroduction() {
  const { hero, settings, family } = useWeddingData();
  const hosts = family.hosts || families.hosts;
  const hostsLine = family.hostsLine || families.hostsLine;

  return (
    <section id="blessings" className="parchment-rich relative overflow-hidden py-28 sm:py-44">
      {/* Premium corner ornaments */}
      <FloralCorner className="absolute top-0 left-0 h-40 w-40 text-temple/22 sm:h-72 sm:w-72" />
      <FloralCorner flip className="absolute top-0 right-0 h-40 w-40 text-temple/22 sm:h-72 sm:w-72" />
      <FloralCorner className="absolute bottom-0 left-0 h-40 w-40 rotate-[-90deg] text-terracotta/18 sm:h-60 sm:w-60" />
      <FloralCorner flip className="absolute right-0 bottom-0 h-40 w-40 rotate-90 text-terracotta/18 sm:h-60 sm:w-60" />

      {/* Premium border frame overlay */}
      <PremiumBorder className="pointer-events-none absolute inset-4 text-gold/20 sm:inset-8" />

      {/* Subtle center glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, color-mix(in oklab, var(--champagne) 35%, transparent) 0%, transparent 65%)",
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.42 }}
        className="relative mx-auto max-w-2xl px-6 text-center"
      >
        <motion.div variants={reveal} transition={{ duration: 1.5 }}>
          <div className="relative mx-auto w-fit">
            <div
              className="absolute inset-[-20%] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, color-mix(in oklab, var(--amber) 40%, transparent) 0%, transparent 70%)",
                filter: "blur(12px)",
              }}
              aria-hidden="true"
            />
            <img
              src={hero.ganeshaImage || photos.ganesha}
              alt="Lord Ganesha"
              className="relative mx-auto h-20 w-20 rounded-full object-cover object-top sm:h-24 sm:w-24 shadow-[0_0_25px_rgba(201,168,76,0.3)] border border-gold/40"
            />
          </div>
          <p className="mt-7 font-heading text-sm tracking-[0.34em] text-maroon sm:text-base">
            {settings.invocation || couple.invocation}
          </p>
        </motion.div>

        <motion.div variants={reveal} transition={{ duration: 1.4 }}>
          <GoldDivider className="my-14" />
        </motion.div>

        <motion.p
          variants={reveal}
          transition={{ duration: 1.4 }}
          className="font-heading text-base tracking-[0.16em] text-maroon uppercase sm:text-lg"
        >
          {families.hosts[0]}
          <span className="mx-3 text-gold-deep">&amp;</span>
          <br className="sm:hidden" />
          {families.hosts[1]}
        </motion.p>

        <motion.p
          variants={reveal}
          transition={{ duration: 1.4 }}
          className="mx-auto mt-9 max-w-lg font-display text-xl leading-relaxed text-temple italic sm:text-2xl"
        >
          {families.hostsLine}
        </motion.p>

        <motion.div variants={reveal} transition={{ duration: 1.6 }} className="mt-16 space-y-4">
          {["Two families.", "Two journeys.", "One sacred union."].map((t, i) => (
            <motion.p
              key={t}
              variants={blurReveal}
              transition={{ duration: 1.8, delay: i * 0.3 }}
              className="font-display text-3xl tracking-[0.05em] text-maroon-deep sm:text-4xl"
            >
              {t}
            </motion.p>
          ))}
        </motion.div>

        <motion.div variants={reveal} transition={{ duration: 1.4 }}>
          <GoldDivider className="mt-14" />
        </motion.div>

        <motion.p
          variants={reveal}
          transition={{ duration: 1.6 }}
          className="mt-10 font-display text-2xl leading-relaxed text-maroon italic sm:text-3xl"
        >
          {couple.tagline}
        </motion.p>
      </motion.div>
    </section>
  );
}

export function CoupleReveal() {
  const { couple: dynamicCouple } = useWeddingData();
  const bride = dynamicCouple.bride || couple.bride;
  const groom = dynamicCouple.groom || couple.groom;
  const storyText = dynamicCouple.story || "Two journeys. One sacred union.";

  return (
    <section id="couple" className="relative overflow-hidden bg-ivory py-24 sm:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="The Couple" title={`${bride.name.split(" ")[0]} & ${groom.name.split(" ")[0]}`} />

        {/* Cinematic storytelling — appears first */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 text-center"
        >
          <p className="font-display text-xl leading-relaxed text-temple italic sm:text-2xl">
            {storyText}
          </p>
        </motion.div>

        {/* Couple portraits */}
        <div className="relative mt-20 grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">

          {/* Bride — Sriya */}
          <motion.figure
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              whileInView={{ clipPath: "inset(0 0 0% 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden shadow-[var(--shadow-frame)]"
            >
              <img
                src={bride.photo || photos.yay}
                alt={bride.name}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-[2s] ease-[var(--ease-silk)] hover:scale-[1.03]"
                style={{ objectPosition: "50% 22%" }}
              />
              {/* Gold frame border */}
              <span className="pointer-events-none absolute inset-2 border border-gold/40" />
              <span className="pointer-events-none absolute inset-5 border border-gold/20" />
              {/* Warm overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, color-mix(in oklab, var(--maroon-deep) 30%, transparent) 0%, transparent 40%)",
                }}
              />
            </motion.div>
            <figcaption className="mt-7 text-center lg:text-right">
              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.3 }}
                className="font-display text-3xl text-maroon sm:text-4xl"
              >
                {bride.name}
              </motion.h3>
              <p className="mt-2 font-body text-sm tracking-[0.1em] text-temple">
                {bride.detail}
              </p>
              <p className="mx-auto mt-4 max-w-xs font-body text-xs leading-relaxed tracking-[0.06em] text-muted-foreground lg:ml-auto lg:mr-0">
                {families.brideGrand[0]}<br />{families.brideGrand[1]}
              </p>
            </figcaption>
          </motion.figure>

          {/* Center monogram */}
          <div className="flex flex-col items-center gap-5 py-4">
            <span className="hidden h-28 w-px bg-gradient-to-b from-transparent via-gold to-transparent lg:block" />
            <WeddingMonogram className="h-44 w-40 sm:h-56 sm:w-48" />
            <p className="font-display text-xl text-temple italic">with</p>
            <span className="hidden h-28 w-px bg-gradient-to-b from-transparent via-gold to-transparent lg:block" />
          </div>

          {/* Groom — Janak */}
          <motion.figure
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:mt-24"
          >
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden shadow-[var(--shadow-frame)]"
            >
              <img
                src={groom.photo || photos.mesmarizing}
                alt={groom.name}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-[2s] ease-[var(--ease-silk)] hover:scale-[1.03]"
                style={{ objectPosition: "42% 40%" }}
              />
              <span className="pointer-events-none absolute inset-2 border border-gold/40" />
              <span className="pointer-events-none absolute inset-5 border border-gold/20" />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, color-mix(in oklab, var(--maroon-deep) 30%, transparent) 0%, transparent 40%)",
                }}
              />
            </motion.div>
            <figcaption className="mt-7 text-center lg:text-left">
              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.4 }}
                className="font-display text-3xl text-maroon sm:text-4xl"
              >
                {groom.name}
              </motion.h3>
              <p className="mt-2 font-body text-sm tracking-[0.1em] text-temple">
                {groom.detail}
              </p>
              <p className="mx-auto mt-4 max-w-xs font-body text-xs leading-relaxed tracking-[0.06em] text-muted-foreground lg:mr-auto lg:ml-0">
                {families.groomParents}<br />{families.groomGrand[0]} {families.groomGrand[1]}
              </p>
            </figcaption>
          </motion.figure>
        </div>

        {/* Final couple reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 text-center"
        >
          <GoldDivider className="mb-14" />
          <p className="font-display text-3xl text-maroon italic sm:text-4xl">Sriya &amp; Janak</p>
          <p className="mt-3 label-caps text-temple">27 August 2026 · Hyderabad</p>
        </motion.div>
      </div>
    </section>
  );
}

export function FamilyBlessing() {
  return (
    <section className="relative overflow-hidden bg-maroon-deep py-24 sm:py-40">
      {/* Faded family photo as background texture */}
      <div className="absolute inset-0 opacity-25">
        <img
          src={photos.fam}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition: "50% 30%", filter: "sepia(30%)" }}
        />
      </div>
      <div className="absolute inset-0 bg-maroon-deep/82" />

      {/* Premium border for invitation feel */}
      <PremiumBorder className="pointer-events-none absolute inset-4 text-gold/15 sm:inset-8" />

      {/* Gold corner diyas */}
      <div className="pointer-events-none absolute top-8 left-8 h-12 w-10 text-amber opacity-60">
        <svg viewBox="0 0 40 60" fill="none" aria-hidden="true" className="h-full w-full">
          <path d="M8 42 Q7 50 10 54 Q20 58 30 54 Q33 50 32 42 Z" fill="currentColor" opacity="0.6" />
          <ellipse cx="20" cy="16" rx="6" ry="10" fill="oklch(0.78 0.15 55)" opacity="0.9" style={{ animation: "diyaFlicker 2.4s ease-in-out infinite", transformOrigin: "20px 22px" }} />
          <ellipse cx="20" cy="14" rx="3.5" ry="7" fill="oklch(0.96 0.12 82)" opacity="0.85" style={{ animation: "diyaFlicker 1.9s ease-in-out 0.3s infinite", transformOrigin: "20px 18px" }} />
        </svg>
      </div>
      <div className="pointer-events-none absolute top-8 right-8 h-12 w-10 text-amber opacity-60">
        <svg viewBox="0 0 40 60" fill="none" aria-hidden="true" className="h-full w-full">
          <path d="M8 42 Q7 50 10 54 Q20 58 30 54 Q33 50 32 42 Z" fill="currentColor" opacity="0.6" />
          <ellipse cx="20" cy="16" rx="6" ry="10" fill="oklch(0.78 0.15 55)" opacity="0.9" style={{ animation: "diyaFlicker 2.1s ease-in-out 0.5s infinite", transformOrigin: "20px 22px" }} />
          <ellipse cx="20" cy="14" rx="3.5" ry="7" fill="oklch(0.96 0.12 82)" opacity="0.85" style={{ animation: "diyaFlicker 1.7s ease-in-out 0.2s infinite", transformOrigin: "20px 18px" }} />
        </svg>
      </div>

      {/* Golden top glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, color-mix(in oklab, var(--gold) 18%, transparent) 0%, transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeading label="Family Blessings" title="Two Families, One Beginning" tone="light" />

        {/* Family photograph */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-16 max-w-2xl"
        >
          <div className="relative overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
            <img
              src={photos.fam}
              alt="Both families gathered beneath a floral arch"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
              style={{ objectPosition: "50% 55%" }}
            />
            <span className="pointer-events-none absolute inset-2 border border-gold/50" />
            <span className="pointer-events-none absolute inset-5 border border-gold/25" />
            {/* Bottom caption veil */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
              style={{
                background: "linear-gradient(to top, color-mix(in oklab, var(--maroon-deep) 80%, transparent) 0%, transparent 100%)",
              }}
            />
          </div>
        </motion.figure>

        {/* Family details */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.3 }}
          className="mt-16 grid gap-12 text-center sm:grid-cols-2"
        >
          <motion.div variants={reveal} transition={{ duration: 1.4 }}>
            <p className="label-caps text-gold-light">The Bride's Family</p>
            <div className="mt-1 mx-auto w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="mt-5 font-display text-2xl text-ivory">
              Sri. Medapati Anil Kumar Reddy &amp; Smt. Sharmila Reddy
            </p>
            <p className="mt-5 font-body text-sm leading-relaxed text-ivory/68">
              {families.brideGrand[0]}
              <br />
              {families.brideGrand[1]}
            </p>
          </motion.div>
          <motion.div variants={reveal} transition={{ duration: 1.4 }}>
            <p className="label-caps text-gold-light">The Groom's Family</p>
            <div className="mt-1 mx-auto w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="mt-5 font-display text-2xl text-ivory">
              Sri S. V. Mohan Reddy &amp; Smt. Vijaya Manohari
            </p>
            <p className="mt-5 font-body text-sm leading-relaxed text-ivory/68">
              Grand S/o Sri S. V. Subha Reddy &amp;
              <br />
              Late Smt. S. V. Narayanamma
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
