import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Toaster } from "sonner";
import { photos } from "@/data/wedding";
import { TempleDoorIntro } from "@/components/wedding/TempleDoorIntro";
import { CinematicHero } from "@/components/wedding/CinematicHero";
import {
  CoupleReveal,
  FamilyBlessing,
  SacredIntroduction,
} from "@/components/wedding/StorySections";
import { CinematicPhoto, QuoteReveal } from "@/components/wedding/CinematicPhoto";
import { EventChapters } from "@/components/wedding/EventChapters";
import { Countdown } from "@/components/wedding/Countdown";
import { Gallery } from "@/components/wedding/Gallery";
import { RSVPForm } from "@/components/wedding/RSVPForm";
import {
  ClosingScreen,
  FinalInvitation,
  SacredMoment,
} from "@/components/wedding/ClosingSections";
import { FloatingMusicButton, Navigation } from "@/components/wedding/Navigation";

const TITLE = "Sriya & Janak — 27 August 2026, Hyderabad";
const DESC =
  "With the blessings of our families, Hamsini Sriya Reddy & S. V. Janak Reddy invite you to their wedding celebrations in Hyderabad, 24–27 August 2026.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <TempleDoorIntro onEnter={() => setEntered(true)} />
      <Toaster position="top-center" />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      >
        <Navigation />
        <FloatingMusicButton />
        <CinematicHero />
        <SacredIntroduction />

        <CinematicPhoto
          src={photos.mesmarizing}
          alt="The couple silhouetted against golden light"
          quote="Where tradition meets forever."
          objectPosition="50% 35%"
        />

        <CoupleReveal />
        <FamilyBlessing />

        <CinematicPhoto
          src={photos.ring}
          alt="Sriya and Janak reaching for each other's hands"
          quote="Two families, one beautiful beginning."
          objectPosition="50% 30%"
        />

        <EventChapters />

        <QuoteReveal quote="Love, celebrated in every tradition." />

        <SacredMoment />
        <Countdown />

        <CinematicPhoto
          src={photos.aMoment}
          alt="The ring ceremony on the illuminated stage"
          quote="Some moments become memories. Some become forever."
          objectPosition="50% 32%"
          petals
        />

        <Gallery />
        <RSVPForm />
        <FinalInvitation />
        <ClosingScreen />
      </motion.main>
    </>
  );
}
