"use client";

import { useEffect, useRef } from "react";

/** Musik mulai otomatis; jika browser memblokir autoplay, sentuhan/klik pertama di mana saja memulainya. */
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;

    let started = false;
    const startMusic = () => {
      if (started || !audio.paused) return;
      void audio.play().then(() => {
        started = true;
        window.removeEventListener("pointerdown", startMusic, true);
        window.removeEventListener("keydown", startMusic, true);
        window.removeEventListener("touchstart", startMusic, true);
      }).catch(() => {
        // Tunggu interaksi berikutnya; tidak menampilkan tombol play/pause.
      });
    };

    startMusic();
    window.addEventListener("pointerdown", startMusic, true);
    window.addEventListener("touchstart", startMusic, true);
    window.addEventListener("keydown", startMusic, true);

    return () => {
      window.removeEventListener("pointerdown", startMusic, true);
      window.removeEventListener("touchstart", startMusic, true);
      window.removeEventListener("keydown", startMusic, true);
    };
  }, []);

  return <audio ref={audioRef} src="/vlowns-media.mp3" loop preload="auto" />;
}
