import { useState } from 'react';
import { CONTACT_LINKS } from '../../data/panelData';

export default function ContactContent() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <div className="panel-animate mb-6">
        <p className="text-[13.5px] leading-[1.8] text-white/60 font-light">
          Reach out for collaborations, interesting ideas, or anything worth saying.
        </p>
      </div>

      <div className="panel-animate mb-6">
        <p className="font-mono text-[9px] text-muted uppercase tracking-[0.15em] mb-3">Channels</p>
        {CONTACT_LINKS.map(({ label, href, text }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            className="flex items-center gap-3 py-3 border-b border-faint last:border-b-0 group no-underline"
          >
            <span className="font-mono text-[8.5px] text-muted w-[62px] tracking-[0.1em]">{label}</span>
            <span className="text-[12.5px] text-white/50 group-hover:text-cyan transition-colors">{text}</span>
          </a>
        ))}
      </div>

      <div className="panel-animate">
        <p className="font-mono text-[9px] text-muted uppercase tracking-[0.15em] mb-3">Or Send a Signal</p>
        {sent ? (
          <div className="border border-cyan/30 rounded-[3px] p-4 text-center">
            <p className="font-mono text-[10px] text-cyan tracking-[0.12em]">SIGNAL TRANSMITTED ✓</p>
            <p className="text-[11.5px] text-muted mt-1.5">I'll get back to you.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            <input type="text" placeholder="Your name"
              className="w-full bg-bg-2 border border-faint rounded-[2px] px-3.5 py-2.5
                text-[12.5px] text-white placeholder-muted outline-none focus:border-cyan/60 transition-colors" />
            <input type="email" placeholder="Your email"
              className="w-full bg-bg-2 border border-faint rounded-[2px] px-3.5 py-2.5
                text-[12.5px] text-white placeholder-muted outline-none focus:border-cyan/60 transition-colors" />
            <textarea placeholder="What's on your mind?" rows={4}
              className="w-full bg-bg-2 border border-faint rounded-[2px] px-3.5 py-2.5
                text-[12.5px] text-white placeholder-muted outline-none resize-none focus:border-cyan/60 transition-colors" />
            <button onClick={() => setSent(true)}
              className="border border-cyan/50 text-cyan font-mono text-[9.5px] tracking-[0.12em]
                px-5 py-2.5 rounded-[2px] hover:bg-cyan/10 transition-colors">
              TRANSMIT →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
