import React, { useState } from 'react';
import {
  Layers,
  TrendingUp,
  Film,
  Palette,
  Layout,
  Code2,
  Database,
  Sparkles,
  Megaphone,
  Video,
  Share2,
  Cpu,
  Terminal,
  Cloud,
} from 'lucide-react';
import { Reveal } from './Animations';
import { skills } from '../data/portfolioData';

const TAB_ICONS = {
  all: Layers,
  marketing: TrendingUp,
  video: Film,
  design: Palette,
  frontend: Layout,
  backend: Code2,
  cloud: Database,
};

// Optional custom icon lookup if a skill item in portfolioData.js includes an `icon` string
const CUSTOM_SKILL_ICONS = {
  sparkles: Sparkles,
  megaphone: Megaphone,
  video: Video,
  palette: Palette,
  share: Share2,
  cpu: Cpu,
  code: Code2,
  terminal: Terminal,
  database: Database,
  cloud: Cloud,
  layout: Layout,
  trending: TrendingUp,
  film: Film,
};

function getSkillIcon(skill) {
  if (skill.icon && CUSTOM_SKILL_ICONS[skill.icon.toLowerCase()]) {
    return CUSTOM_SKILL_ICONS[skill.icon.toLowerCase()];
  }

  const nameLower = (skill.name || '').toLowerCase();
  if (nameLower.includes('ai') || nameLower.includes('prompt') || nameLower.includes('chatgpt') || nameLower.includes('claude')) {
    return Sparkles;
  }
  if (nameLower.includes('ads') || nameLower.includes('marketing') || nameLower.includes('social') || nameLower.includes('meta') || nameLower.includes('tiktok')) {
    return Megaphone;
  }
  if (nameLower.includes('capcut') || nameLower.includes('reel') || nameLower.includes('video') || nameLower.includes('edit')) {
    return Film;
  }
  if (nameLower.includes('canva') || nameLower.includes('design') || nameLower.includes('poster') || nameLower.includes('graphic')) {
    return Palette;
  }
  if (nameLower.includes('react') || nameLower.includes('tailwind') || nameLower.includes('html') || nameLower.includes('css') || nameLower.includes('ui')) {
    return Layout;
  }
  if (nameLower.includes('node') || nameLower.includes('api') || nameLower.includes('server') || nameLower.includes('backend')) {
    return Terminal;
  }
  if (nameLower.includes('mongo') || nameLower.includes('mongoose') || nameLower.includes('sql') || nameLower.includes('database') || nameLower.includes('db')) {
    return Database;
  }

  return TAB_ICONS[skill.category] || Code2;
}

export default function Skills() {
  const [activeSkillTab, setActiveSkillTab] = useState('all');

  const filteredSkills =
    activeSkillTab === 'all'
      ? skills
      : skills.filter((s) => s.category === activeSkillTab);

  const tabs = [
    { id: 'all', label: 'All Skills' },
    { id: 'marketing', label: 'Digital Marketing & AI' },
    { id: 'video', label: 'Video Editing (CapCut)' },
    { id: 'design', label: 'Graphic Design' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & CS' },
    { id: 'cloud', label: 'DB & Cloud' },
  ];

  return (
    <section id="skills" className="py-16 border-t border-white/[0.07]">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400">
              02 / Technical &amp; Creative Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1">
              Skills &amp; Proficiencies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 bg-white/[0.04] p-1.5 rounded-2xl border border-white/10">
            {tabs.map((tab) => {
              const TabIcon = TAB_ICONS[tab.id] || Code2;
              const isActive = activeSkillTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSkillTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-center">
        {filteredSkills.map((skill, idx) => {
          const SkillIcon = getSkillIcon(skill);

          const iconBadgeStyle =
            skill.category === 'marketing'
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
              : skill.category === 'video'
              ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
              : skill.category === 'design'
              ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
              : 'bg-violet-500/15 text-cyan-300 border-white/10';

          return (
            <Reveal key={skill.name} delay={(idx % 6) * 60}>
              <div className="w-[350px] sm:cols-2 sm:w-[auto] md:cols-2 md:w-[auto] group rounded-2xl bg-white/[0.03] backdrop-blur-sm hover:bg-white/[0.06] border border-white/10 hover:border-violet-500/40 p-5 transition-all duration-300">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${iconBadgeStyle}`}
                    >
                      <SkillIcon className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
                      {skill.name}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md border shrink-0 ${
                      skill.category === 'marketing'
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : skill.category === 'video'
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                        : 'bg-white/5 text-slate-400 border-white/10'
                    }`}
                  >
                    {skill.tag}
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      skill.category === 'marketing'
                        ? 'bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500'
                        : skill.category === 'video'
                        ? 'bg-gradient-to-r from-rose-500 via-fuchsia-500 to-amber-400'
                        : 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400'
                    }`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                <div className="flex justify-between items-center mt-2 text-[11px] text-slate-400">
                  <span>
                    {skill.category === 'marketing'
                      ? 'Growth, Strategy & AI Research'
                      : skill.category === 'video'
                      ? 'Senior Production Level'
                      : 'Proficiency'}
                  </span>
                  <span className="font-mono text-slate-300">{skill.level}%</span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}