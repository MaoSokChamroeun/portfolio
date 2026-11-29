import React from 'react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] py-8 text-center text-xs text-slate-500">
      <p>
        © {new Date().getFullYear()} Mao Sokchamroeun • Crafted with React
      </p>
    </footer>
  );
}
