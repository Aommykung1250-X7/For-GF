"use client";

import React, { useRef, useState } from "react";
import { smoothScrollToId } from "@/lib/smoothScroll";
import {
  FloatingPetals,
  ScrollRibbonProgress,
} from "./CoquetteDecorations";
import { HeroSection } from "./HeroSection";
import { LoveLetterSection } from "./LoveLetterSection";
import { MiniGameSection } from "./MiniGameSection";
import { OpenWhenSection } from "./OpenWhenSection";
import { PolaroidGallerySection } from "./PolaroidGallerySection";
import { LightboxPhotoItem, PolaroidLightbox } from "./PolaroidPhoto";
import { StoryChaptersSection } from "./StoryChaptersSection";
import { TimeTogetherSection } from "./TimeTogetherSection";
import {
  VinylMusicPlayer,
  VinylMusicPlayerHandle,
} from "./VinylMusicPlayer";

export function SurpriseExperience() {
  const musicPlayerRef = useRef<VinylMusicPlayerHandle>(null);
  const [letterUnlocked, setLetterUnlocked] = useState(false);

  const [lightboxPhotos, setLightboxPhotos] = useState<LightboxPhotoItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleStartStory = () => {
    musicPlayerRef.current?.playFromGesture();
    smoothScrollToId("counter", { duration: 900, offset: 18 });
  };

  const handleOpenSinglePhoto = (photo: LightboxPhotoItem) => {
    setLightboxPhotos([photo]);
    setLightboxIndex(0);
  };

  const handleOpenGallery = (photos: LightboxPhotoItem[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ScrollRibbonProgress />
      <FloatingPetals />

      <main className="relative z-10">
        <HeroSection
          onStartStory={handleStartStory}
          onOpenPhoto={handleOpenSinglePhoto}
        />
        <TimeTogetherSection />
        <StoryChaptersSection
          onOpenPhotos={(photos, idx = 0) => handleOpenGallery(photos, idx)}
        />
        <PolaroidGallerySection onOpenGalleryAt={handleOpenGallery} />
        <OpenWhenSection />
        <MiniGameSection
          unlocked={letterUnlocked}
          onUnlock={() => setLetterUnlocked(true)}
        />
        <LoveLetterSection unlocked={letterUnlocked} />
      </main>

      <VinylMusicPlayer ref={musicPlayerRef} />

      <PolaroidLightbox
        photos={lightboxPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
