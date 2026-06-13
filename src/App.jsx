import { useState, useCallback } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Nav            from './components/Nav';
import BrainSVG       from './components/BrainSVG';
import Panel          from './components/Panel';
import Cursor         from './components/Cursor';

export default function App() {
  const [activeNode, setActiveNode] = useState(null);

  const handleNodeClick = useCallback((nodeId) => {
    setActiveNode(prev => prev === nodeId ? null : nodeId);
  }, []);

  const handleClose = useCallback(() => {
    setActiveNode(null);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: '#0B0B0B' }}>
      <div className="scanlines" aria-hidden="true" />
      <Cursor />
      <ParticleCanvas />
      <Nav onLogoClick={handleClose} />

      <main
        className="fixed inset-0 flex items-center justify-center"
        style={{ zIndex: 1 }}
      >
        {activeNode && (
          <div
            className="fixed inset-0"
            style={{ zIndex: 0 }}
            onClick={handleClose}
            aria-hidden="true"
          />
        )}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <BrainSVG onNodeClick={handleNodeClick} activeNode={activeNode} />
        </div>
      </main>

      <div
        id="oi-center-text"
        className="fixed bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none opacity-0"
        style={{ zIndex: 5 }}
        aria-hidden="true"
      >
        <div className="font-display text-[10px] font-bold tracking-[0.38em] uppercase mb-1"
          style={{ color: 'rgba(255,255,255,0.18)' }}>
          Your Name
        </div>
        <div className="font-mono text-[8px] tracking-[0.22em]" style={{ color: '#6B6B6B' }}>
          ORDER IN INSANITY
        </div>
      </div>

      <div
        id="oi-hint"
        className="fixed left-1/2 -translate-x-1/2 font-mono text-[7.5px] tracking-[0.22em]
          uppercase pointer-events-none text-center opacity-0"
        style={{ bottom: 64, zIndex: 5, color: '#2A2A2A' }}
        aria-hidden="true"
      >
        ◈ Hover nodes · Click to explore ◈
      </div>

      <Panel activeNode={activeNode} onClose={handleClose} />
    </div>
  );
}
