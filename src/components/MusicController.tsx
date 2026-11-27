import { Disc3, Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useBackgroundMusic } from "../hooks/useBackgroundMusic";
import { audioConfig } from "../config/audio";

export default function MusicController() {
  const music = useBackgroundMusic();
  return (
    <>
      <audio
        ref={music.ref}
        src={audioConfig.src}
        loop
        preload="auto"
        onPlay={music.onPlay}
        onPause={music.onPause}
        onError={music.onError}
      />
      <aside
        className={`music-controller ${music.playing ? "is-playing" : ""}`}
        aria-label="Background music"
      >
        <div className="disc">
          <Disc3 size={28} />
        </div>
        <div className="music-label">
          <span>A little love, on loop</span>
          <small>
            {music.unavailable
              ? "Add your romantic-song.mp3"
              : music.playing
                ? "OUR LITTLE SOUNDTRACK"
                : "LET THE FEELINGS PLAY"}
          </small>
        </div>
        <button
          disabled={music.unavailable}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={music.toggle}
          aria-label={music.playing ? "Pause music" : "Play music"}
        >
          {music.playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button
          disabled={music.unavailable}
          onClick={music.toggleMute}
          aria-label={music.muted ? "Unmute music" : "Mute music"}
        >
          {music.muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
        <Music2 className="music-note" size={13} />
      </aside>
    </>
  );
}
