import React, { useState, useEffect, useRef, useMemo } from 'react';
import { X, Film, Play, AlertCircle } from 'lucide-react';
import pVideo from '../data/pVideo';

const ACTIVE_VIDEO_EVENT = 'portfolio:active-video';

function getModalThumbnail(videoSrc, explicitThumb) {
  if (explicitThumb) return explicitThumb;
  if (!videoSrc || typeof videoSrc !== 'string') return '';

  if (videoSrc.includes('res.cloudinary.com') && videoSrc.includes('/video/upload/')) {
    const transformed = videoSrc.replace(
      '/video/upload/',
      '/video/upload/so_1,w_540,h_960,c_fill,f_jpg,q_auto/'
    );
    return transformed.replace(/\.(mp4|mov|webm|m4v)(\?.*)?$/i, '.jpg$2');
  }

  return '';
}

export default function VideoModal({ project, onClose }) {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [thumbError, setThumbError] = useState(false);
  const videoElRef = useRef(null);

  const videoList = useMemo(() => {
    if (!project) return [];
    if (Array.isArray(project.videos) && project.videos.length > 0) {
      return project.videos
        .filter((v) => Boolean(v?.src))
        .map((v, i) => ({
          id: v.id ?? i + 1,
          title: v.title || `Video ${i + 1}`,
          src: v.src,
          thumbnail: v.thumbnail || v.poster || project.thumbnail || project.poster || '',
        }));
    }
    return pVideo
      .filter((item) => Boolean(item?.video))
      .map((item, i) => ({
        id: item.id ?? i + 1,
        title: item.title || `Video ${i + 1}`,
        src: item.video,
        thumbnail: item.thumbnail || item.poster || project.thumbnail || project.poster || '',
      }));
  }, [project]);

  const currentVideo = videoList[activeVideoIndex] || null;
  const resolvedThumbnail = useMemo(
    () => getModalThumbnail(currentVideo?.src, currentVideo?.thumbnail),
    [currentVideo?.src, currentVideo?.thumbnail]
  );

  const scenes = useMemo(
    () => (Array.isArray(project?.scenes) ? project.scenes : []),
    [project]
  );

  // Reset state, pause any background card videos, and lock body scroll on open
  useEffect(() => {
    if (!project) return;

    setActiveSceneIndex(0);
    setActiveVideoIndex(0);
    setIsPlaying(false);
    setVideoError(false);
    setThumbError(false);

    // Pause all background grid videos so mobile hardware decoder is 100% free
    window.dispatchEvent(new CustomEvent(ACTIVE_VIDEO_EVENT, { detail: 'modal-active' }));

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project]);

  // Run scene slideshow only when no real video is selected
  useEffect(() => {
    if (!project || currentVideo?.src || scenes.length === 0) return;

    const interval = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % scenes.length);
    }, 2600);

    return () => clearInterval(interval);
  }, [project, currentVideo?.src, scenes.length]);

  const stopAndReleaseVideo = () => {
    const vid = videoElRef.current;
    if (vid) {
      vid.pause();
      vid.removeAttribute('src');
      vid.load(); // Frees mobile GPU/RAM buffer immediately
    }
    setIsPlaying(false);
  };

  const handleClose = () => {
    stopAndReleaseVideo();
    onClose?.();
  };

  const handleSelectVideo = (idx) => {
    if (idx === activeVideoIndex) return;
    stopAndReleaseVideo();
    setVideoError(false);
    setThumbError(false);
    setActiveVideoIndex(idx);
  };

  const handleStartPlay = async () => {
    const vid = videoElRef.current;
    if (!vid || videoError) return;
    try {
      if (vid.readyState === 0) {
        vid.load();
      }
      await vid.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  if (!project) return null;

  const activeScene = scenes[activeSceneIndex] || null;
  const showThumbnail = !isPlaying && resolvedThumbnail && !thumbError;

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3 sm:p-4 overscroll-contain"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-3xl bg-[#0d1220] border border-white/15 p-5 sm:p-8 shadow-2xl space-y-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Senior CapCut Edit Breakdown
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-white mt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 text-slate-300 transition-transform"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Horizontal scrollable video selector tabs on mobile */}
        {videoList.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-xs text-slate-400 flex items-center gap-1.5 shrink-0 mr-1">
              <Film className="w-3.5 h-3.5 text-rose-400" />
              Select:
            </span>
            {videoList.map((vid, idx) => (
              <button
                key={vid.id ?? idx}
                type="button"
                onClick={() => handleSelectVideo(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
                  activeVideoIndex === idx
                    ? 'bg-gradient-to-r from-rose-600 to-violet-600 text-white shadow-md'
                    : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/10'
                }`}
              >
                {vid.title}
              </button>
            ))}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid sm:grid-cols-12 gap-5 items-center">
          {/* 9:16 Video Frame */}
          <div className="sm:col-span-5 mx-auto w-48 sm:w-52 aspect-[9/16] rounded-2xl flex flex-col justify-between relative overflow-hidden border border-white/20 shadow-xl bg-slate-950">
            {/* Ambient fallback gradient so the box is never pure black */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${
                project.gradient || 'from-rose-500/20 via-slate-900 to-cyan-500/20'
              } opacity-70 pointer-events-none`}
            />

            {currentVideo?.src ? (
              <>
                {showThumbnail && (
                  <img
                    src={resolvedThumbnail}
                    alt={currentVideo.title || project.title}
                    onError={() => setThumbError(true)}
                    className="absolute inset-0 z-[1] w-full h-full object-cover pointer-events-none"
                  />
                )}

                {!videoError ? (
                  <video
                    ref={videoElRef}
                    key={currentVideo.src}
                    src={currentVideo.src}
                    poster={resolvedThumbnail || undefined}
                    controls={isPlaying}
                    preload="none"
                    loop
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onError={() => {
                      setVideoError(true);
                      setIsPlaying(false);
                    }}
                    className={`relative z-[1] w-full h-full object-cover ${
                      showThumbnail ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                ) : (
                  <div className="relative z-[1] my-auto px-4 text-center space-y-2">
                    <AlertCircle className="w-6 h-6 text-rose-400 mx-auto" />
                    <p className="text-xs font-medium text-slate-200">
                      Video stream unavailable
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Host MP4 on Cloudinary to stream on mobile
                    </p>
                  </div>
                )}

                {/* Instant tap-to-play overlay before video starts */}
                {!isPlaying && !videoError && (
                  <button
                    type="button"
                    onClick={handleStartPlay}
                    className="absolute inset-0 z-[2] flex flex-col items-center justify-center gap-2 bg-black/30 active:bg-black/50 transition-colors"
                  >
                    <span className="w-12 h-12 rounded-full bg-rose-600/90 border border-white/25 flex items-center justify-center text-white shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-white bg-black/60 px-2.5 py-0.5 rounded-full">
                      Tap to Play
                    </span>
                  </button>
                )}
              </>
            ) : activeScene ? (
              <div className="relative z-[1] p-4 flex flex-col justify-between h-full">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${activeScene.gradient} opacity-40 -z-10`}
                />
                <div className="flex items-center justify-between text-[10px] font-mono text-white/80">
                  <span className="px-2 py-0.5 rounded bg-black/50">9:16 REEL</span>
                  <span>{activeScene.time}</span>
                </div>

                <div className="text-center space-y-2 my-auto">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs shadow-md">
                    {activeScene.caption}
                  </span>
                  <p className="text-[11px] text-white/90 leading-snug bg-black/45 p-2 rounded-lg">
                    {activeScene.visualNote}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[10px] text-cyan-300 font-mono">
                  <span>CapCut 60fps</span>
                  <span>
                    Scene {activeSceneIndex + 1}/{scenes.length}
                  </span>
                </div>
              </div>
            ) : (
              <div className="relative z-[1] my-auto text-center text-xs text-slate-400">
                No preview available.
              </div>
            )}
          </div>

          {/* Scene Breakdown */}
          <div className="sm:col-span-7 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Click a scene to inspect editing layers:
            </p>
            {scenes.map((scene, i) => (
              <button
                key={scene.time || i}
                type="button"
                onClick={() => setActiveSceneIndex(i)}
                className={`w-full text-left p-3 sm:p-3.5 rounded-2xl border transition-colors ${
                  activeSceneIndex === i
                    ? 'bg-rose-500/15 border-rose-400/50 text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span>{scene.label}</span>
                  <span className="font-mono text-[11px] text-rose-300">{scene.time}</span>
                </div>
                <p className="text-xs opacity-85">{scene.visualNote}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}