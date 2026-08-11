import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { photos } from "@/data/wedding";
import { useWeddingData } from "@/lib/useWeddingData";
import { FloatingPetals } from "./Particles";
import { GoldDivider } from "./Ornaments";

function CinematicBackground({
  heroImage,
  videoUrl,
  videoLoaded,
  onVideoLoad,
}: {
  heroImage: string;
  videoUrl?: string;
  videoLoaded: boolean;
  onVideoLoad: () => void;
}) {
  // Exact uploaded photograph of couple holding hands raised high under SJ monogram
  const currentHeroImage = photos.heroPhotograph;
  return (
    <>
      {/* Video layer (if supplied and loaded) */}
      {videoUrl ? (
        <video
          className="absolute inset-0 h-full w-full object-contain"
          style={{ objectFit: "contain", objectPosition: "center center", display: videoLoaded ? "block" : "none" }}
          src={videoUrl}
          poster={currentHeroImage}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={onVideoLoad}
          aria-hidden="true"
        />
      ) : null}

      {/* Luxury Hero Crop: Raised hands, heads, faces & torso to below waist beautifully framed */}
      <img
        src={currentHeroImage}
        alt="Hamsini Sriya Reddy and S. V. Janak Reddy"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          objectPosition: "50% 36%",
          display: videoLoaded && videoUrl ? "none" : "block",
        }}
        fetchPriority="high"
      />
    </>
  );
}

export function CinematicHero() {
  console.log("HERO IMAGE: rendered bright static uncropped with object-fit: contain");
  const ref = useRef<HTMLElement>(null);
  const { hero, settings } = useWeddingData();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const line = {
    hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-[100svh] items-end justify-center overflow-hidden bg-nearblack"
    >
      {/* Static couple photo container — zero zoom, zero scale, zero movement */}
      <div className="absolute inset-0">
        <CinematicBackground
          heroImage={hero.heroImage}
          videoUrl={hero.heroVideoUrl}
          videoLoaded={videoLoaded}
          onVideoLoad={() => setVideoLoaded(true)}
        />
      </div>

      {/* Subtle bottom gradient vignette only — keeps couple faces 100% bright and visible */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, color-mix(in oklab, var(--nearblack) 94%, transparent) 0%, color-mix(in oklab, var(--nearblack) 65%, transparent) 25%, transparent 55%)",
        }}
      />

      {/* Atmospheric golden warm light at center */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, color-mix(in oklab, var(--amber) 16%, transparent) 0%, transparent 55%)",
          animation: "hazeDrift 28s ease-in-out infinite",
        }}
        aria-hidden="true"
      />

      {/* Left/right cinematic edge vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, color-mix(in oklab, var(--nearblack) 35%, transparent) 0%, transparent 20%, transparent 80%, color-mix(in oklab, var(--nearblack) 35%, transparent) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ZERO GOPURAM — Full high-quality couple photograph is the visual focus */}

      {/* Light rays */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute top-0 h-full"
            style={{
              left: `${22 + i * 26}%`,
              width: "8%",
              background:
                "linear-gradient(to bottom, color-mix(in oklab, var(--gold-light) 40%, transparent), transparent 60%)",
              filter: "blur(24px)",
              transformOrigin: "top center",
              animation: `rayDrift ${22 + i * 6}s ease-in-out ${i * 3}s infinite`,
              opacity: 0.06,
            }}
          />
        ))}
      </div>

      {/* Floating petals */}
      <FloatingPetals count={14} kinds={["jasmine", "gold"]} />

      {/* Hero text */}
      <motion.div
        style={{ opacity: fade, y: textY }}
        className="relative z-10 mx-auto w-full max-w-3xl px-6 pt-24 pb-32 text-center sm:pb-40"
      >
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.35, delayChildren: 0.3 }}
        >
          <motion.p
            variants={line}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="label-caps text-gold-light/90"
          >
            With the blessings of Lord Ganesha
          </motion.p>

          <motion.p
            variants={line}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 font-display text-lg tracking-[0.14em] text-ivory/80 italic sm:text-xl"
          >
            Welcome to the Wedding Celebration of
          </motion.p>

          <motion.h1
            variants={line}
            transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-[2.6rem] leading-[1.06] tracking-[0.02em] sm:text-6xl lg:text-7xl"
          >
            <span className="text-gold-foil block">{hero.brideName || "Hamsini Sriya Reddy"}</span>
            <span className="my-2 block font-heading text-xl text-ivory/55">&amp;</span>
            <span className="text-gold-foil block">{hero.groomName || "S. V. Janak Reddy"}</span>
          </motion.h1>

          <motion.div variants={line} transition={{ duration: 1.4 }}>
            <GoldDivider className="mt-8" tone="ivory" />
          </motion.div>

          <motion.div
            variants={line}
            transition={{ duration: 1.5 }}
            className="mt-8 flex flex-col items-center gap-2.5 text-ivory"
          >
            <p className="font-heading text-2xl tracking-[0.25em] sm:text-3xl">
              {hero.dateText || "27 AUGUST 2026"}
            </p>
            <p className="label-caps text-gold-light">{settings.sumuhurtham}</p>
            <p className="label-caps mt-0.5 text-ivory/55">{settings.city}</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated scroll indicator */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center"
      >
        <p className="label-caps mb-3 text-ivory/45">Scroll</p>
        <motion.div
          animate={{ scaleY: [0.2, 1, 0.2], originY: 0 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto h-16 w-px bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
