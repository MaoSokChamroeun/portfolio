import React, { useState } from 'react';
import { Terminal, Phone, Mail, Check, Copy, Send } from 'lucide-react';
import { Reveal } from './Animations';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact" className="py-16 border-t border-white/[0.07]">
      <Reveal>
        <div className="rounded-3xl bg-gradient-to-br from-violet-950/40 via-[#0d1222]/95 to-cyan-950/40 backdrop-blur-md border border-white/15 p-8 sm:p-12 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10 justify-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400">
                <Terminal className="w-4 h-4" />
                Let&apos;s Collaborate
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Ready to grow pages, boost campaigns &amp; build digital experiences?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                Looking for someone strong in Digital Marketing, TikTok/Facebook Boosting, Content Scripts &amp; Strategy, AI Research, Video Editing, or Web Dev in Phnom Penh? Reach out below.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2 w-[300px] sm:w-[auto] md:w-[auto] lg:[w-auto] items-center justify-center">
                <div className="p-4 rounded-2xl bg-black/30 border w-[300px] sm:w-[auto] md:w-[auto] lg:[w-auto] border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-300">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400">Phone / Telegram</div>
                      <div className="text-sm font-bold text-white">+855 70 542 973</div>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard('+855 70542973', 'phone')}
                    className="p-2 rounded-lg hover:bg-white/10 text-slate-300 transition-colors"
                    title="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-black/30 border border-white/10 flex items-center justify-between w-[300px] sm:w-[auto] md:w-[auto] lg:[w-auto]">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-300 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="text-[11px] text-slate-400">Email Address</div>
                      <div className="text-sm font-bold text-white truncate">
                        maosokchomroeun@gmail.com
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard('maosokchomroeun@gmail.com', 'email')}
                    className="p-2 rounded-lg hover:bg-white/10 text-slate-300 shrink-0 transition-colors"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href =
                    'mailto:maosokchomroeun@gmail.com?subject=Opportunity%20for%20Mao%20Sokchamroeun';
                }}
                className="rounded-2xl bg-[#090d18]/90 border border-white/10 p-6 space-y-4"
              >
                <h3 className="font-bold text-white text-lg">Send a Direct Note</h3>
                <input
                  type="text"
                  required
                  placeholder="Your Name / Company"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                />
                <textarea
                  rows="3"
                  required
                  placeholder="Hi Sokchamroeun, we'd love to discuss digital marketing, TikTok/FB growth, video editing, or dev..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/25 hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
