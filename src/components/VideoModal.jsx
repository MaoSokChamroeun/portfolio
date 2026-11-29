import React, { useState, useEffect } from 'react';
import { X, Film } from 'lucide-react';
import pVideo from '../data/pVideo';

export default function VideoModal({ project, onClose }) {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  const videoList =
    Array.isArray(project?.videos) && project.videos.length > 0
      ? project.videos.filter((v) => Boolean(v.src))
      : pVideo.map((item, i) => ({
          id: item.id ?? i + 1,
          title: `Video ${i + 1}`,
          src: item.video,
        }));

  const currentVideo = videoList[activeVideoIndex] || null;

  useEffect(() => {
    setActiveSceneIndex(0);
    setActiveVideoIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project || !project.scenes?.length) return;
    const interval = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % project.scenes.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [project]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-3xl bg-[#0d1220] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Senior CapCut Edit Breakdown
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video selector tabs for all videos in pVideo */}
        {videoList.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 flex items-center gap-1.5 mr-1">
              <Film className="w-3.5 h-3.5 text-rose-400" />
              Select Video:
            </span>
            {videoList.map((vid, idx) => (
              <button
                key={vid.id ?? idx}
                type="button"
                onClick={() => setActiveVideoIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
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

        <div className="grid sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-5 mx-auto w-48 aspect-[9/16] rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden border border-white/20 shadow-xl bg-gradient-to-b from-slate-900 to-black">
            {currentVideo?.src ? (
              <video
                key={currentVideo.src}
                src={currentVideo.src}
                controls
                autoPlay
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <>
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.scenes[activeSceneIndex].gradient} opacity-40 transition-all duration-700`}
                />
                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/80">
                  <span className="px-2 py-0.5 rounded bg-black/50">9:16 REEL</span>
                  <span>{project.scenes[activeSceneIndex].time}</span>
                </div>

                <div className="relative z-10 text-center space-y-2 my-auto">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs shadow-md">
                    {project.scenes[activeSceneIndex].caption}
                  </span>
                  <p className="text-[11px] text-white/90 leading-snug bg-black/45 p-2 rounded-lg">
                    {project.scenes[activeSceneIndex].visualNote}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between text-[10px] text-cyan-300 font-mono">
                  <span>CapCut 60fps</span>
                  <span>Scene {activeSceneIndex + 1}/{project.scenes.length}</span>
                </div>
              </>
            )}
          </div>

          <div className="sm:col-span-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Click a scene to inspect editing layers:
            </p>
            {project.scenes?.map((scene, i) => (
              <button
                key={scene.time}
                type="button"
                onClick={() => setActiveSceneIndex(i)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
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