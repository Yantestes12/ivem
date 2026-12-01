import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { resolveIvemAsset } from '../utils/paths';

export function VideoReel({ className = '' }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.defaultMuted = true;
    v.muted = true;
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setPlaying(false);
      });
    }
  }, []);

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !muted;
    v.muted = nextMuted;
    if (!nextMuted) {
      v.volume = 1;
      v.play().catch(() => {});
      setPlaying(true);
    }
    setMuted(nextMuted);
  }

  function togglePlay(e: React.MouseEvent) {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-ink shadow-sm cursor-pointer ${className}`}
      onClick={toggleSound}
      role="region"
      aria-label="Vídeo da Corrida e Caminhada Rio Sem Parar"
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        src={resolveIvemAsset('/img/video-rio-sem-parar.mp4')}
        poster={resolveIvemAsset('/img/video-rio-sem-parar-poster.webp')}
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
        className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-85 transition hover:bg-black/80 group-hover:opacity-100"
      >
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-5 text-white">
        <div className="min-w-0">
          <span className="eyebrow block text-[10px] text-white/75">VÍDEO OFICIAL</span>{' '}
          <p className="mt-1 text-base font-bold leading-snug">
            Corrida e Caminhada Rio Sem Parar
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleSound();
          }}
          aria-pressed={!muted}
          aria-label={muted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
            muted
              ? 'bg-white text-ink hover:bg-white/90'
              : 'bg-brand text-white hover:bg-[#a40511]'
          }`}
        >
          {muted ? (
            <>
              <VolumeX size={15} className="shrink-0" />
              <span>Ativar som</span>
            </>
          ) : (
            <>
              <Volume2 size={15} className="shrink-0" />
              <span>Silenciar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
