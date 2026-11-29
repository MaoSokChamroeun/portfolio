import React from 'react';
import {
  ChevronRight,
  Mail,
  Scissors,
  MapPin,
  Film,
  Megaphone,
  GraduationCap,
  Video,
  Code2,
} from 'lucide-react';
import { Reveal, Typewriter, TiltCard } from './Animations';
import profile from '../assets/profile/profile.jpg'
export default function Hero() {
  return (
    <section className="pt-14 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-7 space-y-6">
        <Reveal delay={50}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Available for Digital Marketing, Video Editing, Design &amp; Dev</span>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] text-white">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Mao Sokchamroeun
            </span>
          </h1>
        </Reveal>

        <Reveal delay={250}>
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-300 min-h-[44px]">
            <Typewriter
              words={[
                'Digital Marketing & Content Strategist',
                'Senior CapCut Video Editor',
                'TikTok & Facebook Growth Builder',
                'AI Research & Full-Stack Dev',
              ]}
            />
          </div>
        </Reveal>

        <Reveal delay={350}>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            Computer Science — Graduated at{' '}
            <span className="text-slate-200 font-medium">
              Royal University of Phnom Penh
            </span>{' '}
            combining <span className="text-cyan-300 font-medium">Digital Marketing &amp; AI Research</span>,{' '}
            <span className="text-rose-300 font-medium">Senior CapCut Video Editing</span>,
            script &amp; strategy for Facebook Pages &amp; TikTok, graphic design, and full-stack web development.
          </p>
        </Reveal>

        <Reveal delay={450}>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 animate-gradient text-white shadow-xl shadow-violet-600/25 hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              <span>Explore My Work</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 transition-all"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Get In Touch</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={550}>
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.08] max-w-lg">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white">Senior</div>
              <div className="text-xs text-slate-400 mt-0.5">Video &amp; Content</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">TT + FB</div>
              <div className="text-xs text-slate-400 mt-0.5">Boosting &amp; Strategy</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-fuchsia-400">AI + R&amp;D</div>
              <div className="text-xs text-slate-400 mt-0.5">Research &amp; Scripts</div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="lg:col-span-5">
        <Reveal direction="scale" delay={250}>
          <TiltCard className="relative mx-auto max-w-md">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 opacity-50 blur-xl animate-pulse" />

            <div className="relative rounded-3xl bg-[#0d1220]/90 backdrop-blur-2xl border border-white/15 p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-md">
                  creator_profile.capcut
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 p-[2px] animate-float">
                    <div className="w-full h-full rounded-2xl bg-[#111827] flex flex-col items-center justify-center text-center">
                      <span className="text-xl font-black bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                        <img src={profile} alt="" className='object-cover rounded-xl' />
                      </span>
                      {/* <span className="text-[9px] text-slate-400 tracking-wider uppercase">
                        2004
                      </span> */}
                    </div>
                  </div>
                  <span
                    title="Open to Work"
                    className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-4 border-[#0d1220]"
                  />
                </div>
                <div>
                  <h2 className="font-bold text-lg text-white">Mao Sokchamroeun</h2>
                  <p className="text-xs text-rose-300 font-medium flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5" />
                    Senior Video Editor &amp; Growth Marketer
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-violet-400" />
                    Phnom Penh, Cambodia
                  </p>
                </div>
              </div>

              <div className="mb-4 p-3 rounded-2xl bg-black/40 border border-white/[0.07] space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-rose-400 font-semibold">
                    <Film className="w-3 h-3" /> CAPCUT MULTI-TRACK
                  </span>
                  <span>1080p • 60FPS</span>
                </div>
                <div className="relative space-y-1.5 py-1 overflow-hidden">
                  <div className="absolute top-0 bottom-0 w-[2px] bg-cyan-400 shadow-[0_0_8px_#22d3ee] z-10 animate-playhead" />
                  <div className="h-2.5 rounded bg-gradient-to-r from-violet-500/70 to-fuchsia-500/70 w-full" />
                  <div className="flex gap-1">
                    <div className="h-2 rounded bg-amber-400/70 w-1/3" />
                    <div className="h-2 rounded bg-rose-400/70 w-1/2" />
                    <div className="h-2 rounded bg-amber-400/70 w-1/6" />
                  </div>
                  <div className="h-2 rounded bg-cyan-500/60 w-11/12" />
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-emerald-400" />
                    Marketing
                  </span>
                  <span className="font-semibold text-slate-200">FB &amp; TikTok Boost • AI R&amp;D</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-slate-400 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-violet-400" />
                    University
                  </span>
                  <span className="font-semibold text-slate-200">RUPP (B.Sc. CS — Year 4)</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Video className="w-4 h-4 text-rose-400" />
                    Video Suite
                  </span>
                  <span className="font-semibold text-slate-200">CapCut Senior • Reels &amp; Ads</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    Dev &amp; Design
                  </span>
                  <span className="font-semibold text-slate-200">Laravel • React • Photoshop</span>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
