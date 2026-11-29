import React, { useState } from 'react';
import { MonitorPlay, Play } from 'lucide-react';
import { Reveal, TiltCard } from './Animations';
import { projects } from '../data/portfolioData';
import { Link } from 'lucide-react';
import VideoProjectDisplay from './VideoProjectDisplay';
import VideoModal from './VideoModal';
import {Globe, ExternalLink} from 'lucide-react';

export default function Projects() {
  const [activeProjectTab, setActiveProjectTab] = useState('all');
  const [selectedVideoModal, setSelectedVideoModal] = useState(null);

  const filteredProjects =
    activeProjectTab === 'all'
      ? projects
      : projects.filter((p) => p.filterKey === activeProjectTab);

  return (
    <>
      <section id="projects" className="py-16 border-t border-white/[0.07]">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                04 / Featured Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-1">
                Video Edits, Design &amp; Web Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 bg-white/[0.04] p-1.5 rounded-2xl border border-white/10">
              {[
                { id: 'all', label: 'All Work' },
                { id: 'video', label: 'Video Editing' },
                { id: 'design', label: 'Graphic Design' },
                { id: 'web', label: 'Full-Stack Web' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveProjectTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeProjectTab === tab.id
                      ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <Reveal key={project.title} delay={idx * 100}>
                
                <TiltCard className="h-full">
                  <div
                    className={`h-full rounded-3xl bg-gradient-to-br ${project.gradient} p-[1px]`}
                  
                  >
                    <div className="h-full rounded-3xl bg-[#0b0f1c]/95 backdrop-blur-xl p-7 flex flex-col justify-between">
                      <div>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                            <Icon className={`w-5 h-5 ${project.accent}`}  />
                          </div>
                          <span className="text-xs font-semibold text-slate-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                            {project.category}
                            
                          </span>
                        </div>

                        {project.duration && (
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-rose-300 bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-md mb-3">
                            <MonitorPlay className="w-3 h-3" />
                            {project.duration}
                          </div>
                        )}

                        {/* {project.isVideoProject && (
                          <VideoProjectDisplay project={project} />
                        )} */}
                        {project.isVideoProject && (
                          <VideoProjectDisplay
                            project={project}
                            showAll={activeProjectTab === 'video'}
                          />
                        )}
                        <h3 className="text-xl font-bold text-white mb-2.5">{project.title}</h3>
                        <p className="text-sm text-slate-400 leading-relaxed mb-5">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/[0.05] text-slate-200 border border-white/[0.08]"
                            >
                              {t}
                              
                            </span>
                          ))}
                        </div>

                        {project.isVideoProject && (
                          <button
                            type="button"
                            onClick={() => setSelectedVideoModal(project)}
                            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-violet-600 hover:from-rose-500 hover:to-violet-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-600/20 transition-all"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Inspect CapCut Edit Breakdown</span>
                          </button>
                        )}

                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2 transition-all"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>Visit Live Website</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      <VideoModal
        project={selectedVideoModal}
        onClose={() => setSelectedVideoModal(null)}
      />
    </>
  );
}
