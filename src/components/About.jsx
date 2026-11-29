import React from 'react';
import { Sparkles, User } from 'lucide-react';
import { Reveal } from './Animations';

export default function About() {
  return (
    <section id="about" className="py-16 border-t border-white/[0.07]">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              01 / Profile Overview
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1">
              Creative Editor, Marketer &amp; Builder
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md">
            Blending AI-driven research, script &amp; content strategy, TikTok/Facebook boosting, video editing, and web engineering.
          </p>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        <Reveal delay={100} className="md:col-span-2">
          <div className="h-full rounded-3xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-7 hover:border-violet-500/40 transition-colors">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-violet-400" />
              Objective &amp; Creative Vision
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-5">
              I am a dedicated Computer Science student at the Royal University of Phnom Penh with
              hands-on expertise in <strong className="text-white">Digital Marketing</strong>,{' '}
              <strong className="text-white">TikTok &amp; Facebook Boosting</strong>,{' '}
              <strong className="text-white">Content Scriptwriting &amp; Strategy</strong>, and{' '}
              <strong className="text-white">AI &amp; Market Research</strong>—alongside{' '}
              <strong className="text-white">Senior CapCut Video Editing</strong>, Adobe Photoshop,
              and full-stack web development with Laravel &amp; React.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {[
                'AI & Trend Research',
                'Hook & Script Writing',
                'TikTok & FB Boosting',
                'Social Page Management',
                'High-Retention Editing',
              ].map((soft) => (
                <span
                  key={soft}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-violet-500/15 to-cyan-500/15 border border-white/10 text-slate-200"
                >
                  ✦ {soft}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="h-full rounded-3xl bg-white/[0.03] backdrop-blur-sm border border-white/10 p-7 space-y-4 hover:border-cyan-500/40 transition-colors">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-cyan-400" />
              Personal Bio
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-white/[0.06] pb-2">
                <span className="text-slate-400">Full Name</span>
                <span className="text-slate-200 font-medium">Mao Sokchamroeun</span>
              </li>
              <li className="flex justify-between border-b border-white/[0.06] pb-2">
                <span className="text-slate-400">Date of Birth</span>
                <span className="text-slate-200 font-medium">15 April 2004</span>
              </li>
              <li className="flex justify-between border-b border-white/[0.06] pb-2">
                <span className="text-slate-400">Hometown</span>
                <span className="text-slate-200 font-medium">Chumkiri, Kampot</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Current City</span>
                <span className="text-slate-200 font-medium">Kamboul, Phnom Penh</span>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
