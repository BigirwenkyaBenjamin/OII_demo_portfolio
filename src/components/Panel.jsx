import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { PANEL_DATA } from '../data/panelData';
import AboutContent   from './panels/AboutContent';
import CodingContent  from './panels/CodingContent';
import WritingContent from './panels/WritingContent';
import PhotoContent   from './panels/PhotoContent';
import ScienceContent from './panels/ScienceContent';
import ResumeContent  from './panels/ResumeContent';
import ContactContent from './panels/ContactContent';

const CONTENT_MAP = {
  about:   AboutContent,
  coding:  CodingContent,
  writing: WritingContent,
  photo:   PhotoContent,
  science: ScienceContent,
  resume:  ResumeContent,
  contact: ContactContent,
};

export default function Panel({ activeNode, onClose }) {
  const panelRef  = useRef(null);
  const bodyRef   = useRef(null);
  const prevNode  = useRef(null);
  const [visible, setVisible] = useState(false);

  // Slide open/close
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    if (activeNode && !prevNode.current) {
      // First open
      setVisible(true);
      gsap.fromTo(el, { x: '100%' }, {
        x: '0%', duration: 0.52, ease: 'power3.out', clearProps: 'transform',
      });
    } else if (activeNode && prevNode.current && activeNode !== prevNode.current) {
      // Switch panel — quick flash
      gsap.fromTo(el, { opacity: 0.6 }, { opacity: 1, duration: 0.25, ease: 'power2.out' });
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    } else if (!activeNode && prevNode.current) {
      // Close
      gsap.to(el, {
        x: '100%', duration: 0.34, ease: 'power2.in',
        onComplete: () => setVisible(false),
      });
    }

    prevNode.current = activeNode;
  }, [activeNode]);

  // Animate in panel items whenever content changes
  useEffect(() => {
    if (!activeNode || !bodyRef.current) return;
    const timer = setTimeout(() => {
      const items = bodyRef.current?.querySelectorAll('.panel-animate');
      if (!items?.length) return;
      gsap.fromTo(items,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.38, stagger: 0.055, ease: 'power2.out' }
      );
    }, 80);
    return () => clearTimeout(timer);
  }, [activeNode]);

  // ESC key to close
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const data = activeNode ? PANEL_DATA[activeNode] : null;
  const ContentComponent = activeNode ? CONTENT_MAP[activeNode] : null;

  return (
    <aside
      ref={panelRef}
      className="fixed top-0 right-0 bottom-0 z-50 flex flex-col"
      style={{
        width: 'clamp(320px, 440px, 95vw)',
        background: '#0f0f0f',
        borderLeft: '1px solid #2A2A2A',
        transform: 'translateX(100%)',
        display: visible ? 'flex' : 'none',
      }}
      aria-modal="true"
      role="dialog"
    >
      {/* Header */}
      <div className="flex items-start justify-between px-8 pt-7 pb-5 border-b border-faint shrink-0">
        <div>
          <h2 className="font-display text-[22px] font-bold text-white/90 leading-none">
            {data?.title}
          </h2>
          <p className="font-mono text-[8.5px] text-cyan tracking-[0.2em] mt-1.5 uppercase">
            {data?.sub}
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close panel"
          className="w-8 h-8 rounded-full border border-faint text-muted flex items-center justify-center
            text-sm hover:border-cyan hover:text-cyan transition-colors shrink-0 mt-0.5 ml-4"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div
        ref={bodyRef}
        className="flex-1 overflow-y-auto px-8 py-7 scrollbar-thin"
      >
        {ContentComponent && <ContentComponent key={activeNode} />}
      </div>

      {/* Footer */}
      <div className="px-8 py-4 border-t border-faint shrink-0 flex items-center justify-between">
        <span className="font-mono text-[8px] text-faint tracking-[0.15em] uppercase">
          ORDER IN INSANITY
        </span>
        <span className="font-mono text-[8px] text-faint">[ ESC to close ]</span>
      </div>
    </aside>
  );
}
