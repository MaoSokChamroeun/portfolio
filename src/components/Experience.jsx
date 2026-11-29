import React from 'react';
import {
  Megaphone,
  ChevronRight,
  Briefcase,
  GraduationCap,
  Wrench,
  Award,
} from 'lucide-react';
import { Reveal } from './Animations';
import { certifications } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-16 border-t border-white/[0.07]">
      <Reveal>
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
            03 / Journey &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-1">
            Experience, Education &amp; AWS Badges
          </h2>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <Reveal delay={80}>
            <div className="relative pl-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-emerald-400 before:via-rose-500 before:to-violet-500">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
                <Megaphone className="w-3 h-3 text-emerald-300" />
              </div>
              <div className="rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-6 hover:border-emerald-500/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">
                    Digital Marketing, Content Strategist &amp; Senior CapCut Editor
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Social Growth &amp; AI
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3">
                  TikTok &amp; Facebook Boosting • Scriptwriting • Content Strategy • AI Research
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Plan content strategies, write high-retention hooks &amp; video scripts, and manage Facebook Pages and TikTok accounts with strong AI &amp; trend research.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>
                      Boost TikTok and Facebook posts/ads and edit commercial reels (such as Jeerina Klinik promos) with synchronized Khmer captions and cover designs.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="relative pl-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-violet-500 before:to-cyan-500">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-violet-600/20 border-2 border-violet-400 flex items-center justify-center">
                <Briefcase className="w-3 h-3 text-violet-300" />
              </div>
              <div className="rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-6 hover:border-violet-500/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">IT Support Specialist</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
                    3 Months Experience
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3">Hardware &amp; Operating Systems</p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>
                      Diagnosed and repaired laptop and desktop hardware malfunctions efficiently.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>
                      Installed, configured, and optimized Windows operating systems and drivers.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="relative pl-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-cyan-500 before:to-fuchsia-500">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center">
                <GraduationCap className="w-3 h-3 text-cyan-300" />
              </div>
              <div className="rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-6 hover:border-cyan-500/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">
                    B.Sc. in Computer Science — Graduated
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    2026 – Present
                  </span>
                </div>
                <p className="text-sm text-slate-300 font-medium">
                  Royal University of Phnom Penh (RUPP)
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  Focus: Data Structures &amp; Algorithms, OOP, Database Systems, Web Engineering, and Software Architecture.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="relative pl-8">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-fuchsia-500/20 border-2 border-fuchsia-400 flex items-center justify-center">
                <Wrench className="w-3 h-3 text-fuchsia-300" />
              </div>
              <div className="rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-6 hover:border-fuchsia-500/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">
                    Specialized IT, Video Editing &amp; Design 
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30">
                    2026 – Work On
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-slate-300 mt-2">
                  <li>• Digital Marketing, TikTok/Facebook Boosting, Scriptwriting &amp; AI Research</li>
                  <li>• CapCut Advanced Motion Editing, Keyframing &amp; Social Media Commercials</li>
                  <li>• PHP &amp; Laravel (Basic to Advanced) + Data Structures &amp; Algorithms</li>
                  <li>• Graphic Design Suite: Adobe Photoshop &amp; Adobe Illustrator</li>
                  <li>• Graduated from Hun Sen Angchork High School (2022 – 2023)</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <Reveal delay={150}>
            <div className="rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] backdrop-blur-sm border border-white/10 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-5">
                <Award className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold text-white">Verified Certifications</h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, index) => {
                  const IconComponent = cert.icon;
                  return (
                    <div
                      key={index}
                      className="group p-4 rounded-2xl bg-[#0b101d]/90 border border-white/10 hover:border-amber-400/40 transition-all flex items-center gap-4"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-slate-950 shrink-0 shadow-lg group-hover:scale-105 transition-transform`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">{cert.issuer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
