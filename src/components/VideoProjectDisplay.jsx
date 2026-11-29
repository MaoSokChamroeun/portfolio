import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';

function TwoVideoSlot({ videoSrc, numberLabel, isMuted, onToggleMute }) {
  const videoRef = useRef(null);
  const progressBarRef = useRef(null);
  const cardRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Pause automatically when scrolled off-screen to save CPU/GPU
  useEffect(() => {
    const el = cardRef.current;
    const vid = videoRef.current;
    if (!el || !vid || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !vid.paused) {
          vid.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoSrc]);

  const togglePlay = async (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      try {
        await vid.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    const bar = progressBarRef.current;
    if (!vid || !bar || !vid.duration) return;
    const pct = Math.min(100, Math.max(0, (vid.currentTime / vid.duration) * 100));
    bar.style.width = `${pct}%`;
  };

  return (
    <div
      ref={cardRef}
      className="rounded-2xl overflow-hidden border border-white/15 bg-black/70 relative group"
    >
      <div className="relative aspect-[9/16] max-h-72 w-full mx-auto flex flex-col justify-between overflow-hidden">
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          preload="metadata"
          loop
          muted={isMuted}
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          className="w-full h-full object-cover"
        />

        <div className="relative z-10 p-2.5 flex items-center justify-between text-[10px] font-mono pointer-events-none">
          <span className="px-2 py-0.5 rounded bg-black/70 text-white font-bold border border-white/15">
            #{numberLabel}
          </span>
        </div>

        <div className="relative z-10 p-2.5 bg-gradient-to-t from-black/90 to-transparent space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
                title={isPlaying ? 'Pause Video' : 'Play Video'}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={onToggleMute}
                className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-slate-300" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
                )}
              </button>
            </div>

            <span className="text-[10px] font-mono text-slate-300">#{numberLabel}</span>
          </div>

          <div className="w-full h-1 rounded-full bg-white/20 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-0 bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400 transition-[width] duration-150"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VideoProjectDisplay({ project }) {
  const [pageStart, setPageStart] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [reelSceneIdx, setReelSceneIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const isGraphicDesign =
    project?.category?.toLowerCase().includes('graphic') ||
    project?.category?.toLowerCase().includes('design') ||
    project?.type?.toLowerCase() === 'graphic-design' ||
    project?.type?.toLowerCase() === 'poster';

  const imageList = useMemo(() => {
    if (Array.isArray(project?.images) && project.images.length > 0) {
      return project.images.filter(Boolean);
    }
    const single = project?.image || project?.poster || project?.thumbnail;
    return single ? [single] : [];
  }, [project]);

  const videoList = useMemo(() => {
    if (isGraphicDesign) return [];
    if (Array.isArray(project?.videos) && project.videos.length > 0) {
      return project.videos.filter((v) => Boolean(v?.src));
    }
    if (project?.videoUrl) {
      return [{ id: 'default', title: project.title, src: project.videoUrl }];
    }
    return [];
  }, [isGraphicDesign, project]);

  const hasRealVideo = videoList.length > 0;
  const twoVideos = videoList.slice(pageStart, pageStart + 2);
  const scenes = useMemo(
    () => (Array.isArray(project?.scenes) ? project.scenes : []),
    [project]
  );

  useEffect(() => {
    setPageStart(0);
    setImageIdx(0);
    setReelSceneIdx(0);
    setProgress(0);
  }, [project]);

  useEffect(() => {
    if (isGraphicDesign || hasRealVideo || scenes.length === 0) return;

    const sceneTimer = setInterval(() => {
      setReelSceneIdx((prev) => (prev + 1) % scenes.length);
      setProgress(0);
    }, 2800);

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 3.6));
    }, 100);

    return () => {
      clearInterval(sceneTimer);
      clearInterval(progressTimer);
    };
  }, [isGraphicDesign, hasRealVideo, scenes.length]);

  const toggleMute = (e) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  };

  // 1. Graphic Design / Poster View
  if (isGraphicDesign) {
    const currentImage = imageList[imageIdx];

    return (
      <div className="mb-5 space-y-2.5">
        <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/70 relative">
          {currentImage ? (
            <div className="relative flex items-center justify-center bg-black/80">
              <img
                src={currentImage}
                alt={`${project?.title || 'Graphic Design'} ${imageIdx + 1}`}
                loading="lazy"
                className="w-full max-h-80 object-contain mx-auto"
              />
              {imageList.length > 1 && (
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-mono font-bold border border-white/15">
                  #{imageIdx + 1} / {imageList.length}
                </span>
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-xs font-mono text-slate-400">
              No poster image attached for this graphic design project.
            </div>
          )}
        </div>

        {imageList.length > 1 && (
          <div className="flex items-center justify-between px-1 text-[11px] font-mono text-slate-400">
            <span>
              Design #{imageIdx + 1} of {imageList.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={imageIdx === 0}
                onClick={(e) => {
                  e.stopPropagation();
                  setImageIdx((prev) => Math.max(0, prev - 1));
                }}
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-35 text-white transition-colors"
                title="Previous Image"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={imageIdx >= imageList.length - 1}
                onClick={(e) => {
                  e.stopPropagation();
                  setImageIdx((prev) => Math.min(imageList.length - 1, prev + 1));
                }}
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-35 text-white transition-colors"
                title="Next Image"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. Real Video Grid View (2 Videos at a Time)
  if (hasRealVideo) {
    const canPrev = pageStart > 0;
    const canNext = pageStart + 2 < videoList.length;

    return (
      <div className="mb-5 space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {twoVideos.map((vid, localIdx) => {
            const actualIdx = pageStart + localIdx;
            return (
              <TwoVideoSlot
                key={vid.id ?? actualIdx}
                videoSrc={vid.src}
                numberLabel={actualIdx + 1}
                isMuted={isMuted}
                onToggleMute={toggleMute}
              />
            );
          })}
        </div>

        {videoList.length > 2 && (
          <div className="flex items-center justify-between px-1 text-[11px] font-mono text-slate-400">
            <span>
              Videos #{pageStart + 1}–#{Math.min(pageStart + 2, videoList.length)} of{' '}
              {videoList.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={!canPrev}
                onClick={(e) => {
                  e.stopPropagation();
                  setPageStart((prev) => Math.max(0, prev - 2));
                }}
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-35 text-white transition-colors"
                title="Previous 2 videos"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={!canNext}
                onClick={(e) => {
                  e.stopPropagation();
                  setPageStart((prev) =>
                    prev + 2 < videoList.length ? prev + 2 : prev
                  );
                }}
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-35 text-white transition-colors"
                title="Next 2 videos"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. Fallback Animated CapCut Reel Preview
  if (scenes.length === 0) return null;
  const currentScene = scenes[reelSceneIdx];

  return (
    <div className="mb-5 rounded-2xl overflow-hidden border border-white/15 bg-black/70 relative group">
      <div className="relative aspect-[9/16] max-h-72 w-full mx-auto flex flex-col justify-between overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${currentScene.gradient} opacity-65 transition-all duration-700 scale-105`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/50" />

        <div className="relative z-10 p-3 flex items-center justify-between text-[10px] font-mono">
          <span className="px-2 py-0.5 rounded bg-rose-500/80 text-white font-bold tracking-wider">
            ● CAPCUT REEL
          </span>
          <span className="px-2 py-0.5 rounded bg-black/60 text-cyan-300">
            {currentScene.time}
          </span>
        </div>

        <div className="relative z-10 px-4 text-center space-y-2 my-auto">
          <div className="inline-block px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs shadow-lg">
            {currentScene.caption}
          </div>
          <p className="text-[11px] text-white/95 bg-black/55 px-2.5 py-1.5 rounded-xl border border-white/10 leading-snug">
            {currentScene.visualNote}
          </p>
        </div>

        <div className="relative z-10 p-3 bg-gradient-to-t from-black/90 to-transparent space-y-2">
          <div className="w-full h-1 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}