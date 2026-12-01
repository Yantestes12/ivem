import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { resolveIvemAsset } from '../utils/paths';

export function VideoReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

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
    <div className="hero-reel-wrap">
      <div
        className="hero-reel-card group"
        onClick={toggleSound}
        role="region"
        aria-label="Vídeo oficial da Corrida e Caminhada Rio Sem Parar"
      >
        <video
          ref={videoRef}
          className="hero-reel-video"
          src={resolveIvemAsset('/img/video-rio-sem-parar.mp4')}
          poster={resolveIvemAsset('/img/video-rio-sem-parar-poster.webp')}
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.duration > 0) {
              setProgress((el.currentTime / el.duration) * 100);
            }
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/40" />

        {/* Top bar: Live badge + Play/Pause */}
        <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-vivid" />
            Execução ao vivo
          </span>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/75"
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </div>

        {/* Bottom bar: Click-for-sound pill */}
        <div className="absolute inset-x-3.5 bottom-4 z-10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSound();
            }}
            aria-pressed={!muted}
            aria-label={muted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
            className={`hero-sound-btn ${!muted ? 'is-unmuted' : ''}`}
          >
            {muted ? (
              <>
                <VolumeX size={17} className="shrink-0" />
                <span>Clique para ativar o som</span>
              </>
            ) : (
              <>
                <Volume2 size={17} className="shrink-0 text-azure" />
                <span>Som ativado · Silenciar</span>
                <span className="sound-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </>
            )}
          </button>
        </div>

        {/* Progress line */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/20">
          <div
            className="h-full bg-gradient-to-r from-azure via-white to-vivid transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
