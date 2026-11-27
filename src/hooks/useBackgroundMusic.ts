import { useEffect, useRef, useState } from "react";
import { audioConfig } from "../config/audio";

export function useBackgroundMusic() {
  const ref = useRef<HTMLAudioElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const audio = ref.current;
    if (!audio) return;
    audio.volume = audioConfig.volume;
    const start = () => {
      if (!manuallyPaused.current && audio.paused) void audio.play().catch(() => {});
    };
    start();
    document.addEventListener("pointerdown", start);
    document.addEventListener("keydown", start);
    return () => {
      document.removeEventListener("pointerdown", start);
      document.removeEventListener("keydown", start);
    };
  }, []);
  const toggle = () => {
    const audio = ref.current;
    if (!audio || unavailable) return;
    if (!audio.paused) {
      manuallyPaused.current = true;
      audio.pause();
    } else {
      manuallyPaused.current = false;
      void audio.play().catch(() => {});
    }
  };
  return {
    ref,
    playing,
    muted,
    unavailable,
    toggle,
    toggleMute: () => {
      if (ref.current) {
        ref.current.muted = !ref.current.muted;
        setMuted(ref.current.muted);
      }
    },
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onError: () => {
      setUnavailable(true);
      setPlaying(false);
    },
  };
}
