import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";

type MusicPlayerProps = {
  src: string;
  title: string;
  shouldAutoInitialize: boolean;
};

export function MusicPlayer({ src, title, shouldAutoInitialize }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!shouldAutoInitialize || !audio || hasError) return;

    const attemptPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Browser blocked or audio missing; user can still use Play button manually.
        setIsPlaying(false);
      }
    };

    void attemptPlay();
  }, [shouldAutoInitialize, hasError]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <aside
      aria-label="Background music player"
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-[380px] rounded-[10px] border border-line bg-surface/95 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(31,29,27,0.08)] backdrop-blur-[4px] sm:left-auto sm:right-6 sm:bottom-6 sm:w-[340px]"
    >
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          disabled={hasError}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-surface transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] tracking-[0.08em] uppercase text-muted">
            <Music className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>{hasError ? "Audio unavailable" : isPlaying ? "Playing" : "Music"}</span>
          </div>
          <p className="truncate text-[13px] font-medium text-ink">
            {hasError ? "Add track to public/music/" : title || "Birthday soundtrack"}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={toggleMute}
            disabled={hasError}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-muted transition-colors hover:bg-cream hover:text-ink disabled:opacity-45"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            disabled={hasError}
            onChange={(event) => {
              const nextVolume = Number(event.target.value);
              setVolume(nextVolume);
              if (nextVolume > 0 && isMuted) {
                setIsMuted(false);
              }
            }}
            aria-label="Music volume"
            className="h-1.5 w-14 cursor-pointer accent-accent disabled:cursor-not-allowed disabled:opacity-45"
          />
        </div>
      </div>
    </aside>
  );
}

