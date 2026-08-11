import { useEffect, useState } from "react";
import { ref, onValue, set, get } from "firebase/database";
import { db } from "./firebase";
import { couple as defaultCouple, events as defaultEvents, gallery as defaultGallery, families as defaultFamilies, photos as defaultPhotos, type WeddingEvent } from "@/data/wedding";

export interface WeddingSettings {
  invocation: string;
  tagline: string;
  weddingDateLabel: string;
  sumuhurtham: string;
  city: string;
  weddingISO: string;
}

export interface HeroData {
  brideName: string;
  groomName: string;
  subheading: string;
  dateText: string;
  heroImage: string;
  heroMobileImage?: string;
  heroVideoUrl?: string;
  ganeshaImage: string;
}

export interface CoupleData {
  bride: {
    name: string;
    detail: string;
    photo: string;
  };
  groom: {
    name: string;
    detail: string;
    photo: string;
  };
  story: string;
}

export interface PellikuthuruData {
  title: string;
  message: string;
  day: string;
  dateNum: string;
  month: string;
  year: string;
  time: string;
  timeNote?: string;
  venueName: string;
  venueAddress: string;
  dresscode: string;
  image: string;
}

export interface DynamicWeddingData {
  settings: WeddingSettings;
  hero: HeroData;
  couple: CoupleData;
  pellikuthuru: PellikuthuruData;
  events: WeddingEvent[];
  gallery: Array<{ src: string; alt: string; span?: "tall" | "wide"; category?: string }>;
  family: typeof defaultFamilies;
  musicTrack: string;
  loading: boolean;
  isFromFirebase: boolean;
}

const initialData: DynamicWeddingData = {
  settings: {
    invocation: defaultCouple.invocation,
    tagline: defaultCouple.tagline,
    weddingDateLabel: defaultCouple.weddingDateLabel,
    sumuhurtham: defaultCouple.sumuhurtham,
    city: defaultCouple.city,
    weddingISO: defaultCouple.weddingISO,
  },
  hero: {
    brideName: defaultCouple.bride.name,
    groomName: defaultCouple.groom.name,
    subheading: "invite you to celebrate their journey of love, tradition and togetherness.",
    dateText: "27 AUGUST 2026",
    heroImage: defaultPhotos.aMoment,
    ganeshaImage: defaultPhotos.ganesha,
  },
  couple: {
    bride: {
      name: defaultCouple.bride.name,
      detail: defaultCouple.bride.detail,
      photo: defaultPhotos.yay,
    },
    groom: {
      name: defaultCouple.groom.name,
      detail: defaultCouple.groom.detail,
      photo: defaultPhotos.mesmarizing,
    },
    story: "Two journeys. One sacred union.",
  },
  pellikuthuru: {
    title: "Pellikuthuru",
    message: "You are invited to a day of love, laughter and golden traditions before the sacred journey unfolds",
    day: "Wednesday",
    dateNum: "26",
    month: "Aug",
    year: "2026",
    time: "11:00 AM onwards",
    timeNote: "Followed by Lunch & High-Tea",
    venueName: "Bhumi Farms",
    venueAddress: "Green Acres Farmlands, Near Chilkuri Balaji temple, Hyderabad",
    dresscode: "Vintage",
    image: defaultPhotos.yay,
  },
  events: defaultEvents as WeddingEvent[],
  gallery: defaultGallery as unknown as Array<{ src: string; alt: string; span?: "tall" | "wide"; category?: string }>,
  family: defaultFamilies,
  musicTrack: "/audio/wedding-song.mp3",
  loading: true,
  isFromFirebase: false,
};

export function useWeddingData(): DynamicWeddingData {
  const [data, setData] = useState<DynamicWeddingData>(initialData);

  useEffect(() => {
    const weddingRef = ref(db, "wedding");
    
    // Subscribe to Firebase RTDB realtime updates
    const unsubscribe = onValue(
      weddingRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const val = snapshot.val();
          setData({
            settings: { ...initialData.settings, ...(val.settings || {}) },
            hero: { ...initialData.hero, ...(val.hero || {}) },
            couple: {
              bride: { ...initialData.couple.bride, ...(val.couple?.bride || {}) },
              groom: { ...initialData.couple.groom, ...(val.couple?.groom || {}) },
              story: val.couple?.story || initialData.couple.story,
            },
            pellikuthuru: { ...initialData.pellikuthuru, ...(val.pellikuthuru || {}) },
            events: defaultEvents as WeddingEvent[],
            gallery: val.gallery ? (Array.isArray(val.gallery) ? val.gallery : Object.values(val.gallery)) : initialData.gallery,
            family: { ...initialData.family, ...(val.family || {}) },
            musicTrack: val.musicTrack || initialData.musicTrack,
            loading: false,
            isFromFirebase: true,
          });
        } else {
          // If RTDB empty, seed default data to Firebase so admin can immediately edit
          set(weddingRef, {
            settings: initialData.settings,
            hero: initialData.hero,
            couple: initialData.couple,
            pellikuthuru: initialData.pellikuthuru,
            events: initialData.events,
            gallery: initialData.gallery,
            family: initialData.family,
            musicTrack: initialData.musicTrack,
          }).catch((e) => console.warn("Firebase RTDB seed error:", e));

          setData({ ...initialData, loading: false });
        }
      },
      (error) => {
        console.warn("Firebase RTDB read warning (using fallback data):", error);
        setData({ ...initialData, loading: false });
      }
    );

    return () => unsubscribe();
  }, []);

  return data;
}

/** Helper to update a specific path in Firebase RTDB */
export async function updateWeddingPath(path: string, payload: any): Promise<void> {
  const targetRef = ref(db, `wedding/${path}`);
  await set(targetRef, payload);
}
