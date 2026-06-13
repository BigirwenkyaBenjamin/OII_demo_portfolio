import { useState, useCallback } from 'react';
import { animate } from 'animejs';
import { NODES, TRACES } from '../data/brainData';
import { useBrainIntro } from '../hooks/useBrainIntro';

const CYAN  = '#00D4D4';
const AMBER = '#FFB347';
const FAINT = '#2A2A2A';

function getColor(c) { return c === 'amber' ? AMBER : CYAN; }

export default function BrainSVG({ onNodeClick, activeNode }) {
  const [hovered, setHovered] = useState(null);
  useBrainIntro();

  const handleEnter = useCallback((nodeId, connectedTraces) => {
    setHovered(nodeId);
    connectedTraces.forEach(id => {
      const el = document.getElementById(`oi-trace-${id}`);
      if (el) animate(el, { opacity: [null, 0.78], ease: 'outCubic', duration: 280 });
    });
    const ring = document.getElementById(`oi-ring-${nodeId}`);
    if (ring) {
      const cur = parseFloat(ring.getAttribute('r'));
      animate(ring, { r: cur + 4, ease: 'outElastic(1, 0.6)', duration: 350 });
    }
  }, []);

  const handleLeave = useCallback((nodeId, connectedTraces) => {
    setHovered(null);
    connectedTraces.forEach(id => {
      const el = document.getElementById(`oi-trace-${id}`);
      if (el) animate(el, { opacity: [null, 0.22], ease: 'outCubic', duration: 500 });
    });
    const ring = document.getElementById(`oi-ring-${nodeId}`);
    if (ring) {
      const cur = parseFloat(ring.getAttribute('r'));
      animate(ring, { r: Math.max(cur - 4, 14), ease: 'outCubic', duration: 300 });
    }
  }, []);

  return (
    <svg
      id="oi-brain"
      viewBox="0 0 520 520"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none overflow-visible"
      style={{ width: 'min(520px, 80vw)', height: 'min(520px, 80vh)' }}
      role="img"
      aria-label="Interactive silicon brain"
    >
      <defs>
        <filter id="glow-cyan" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur"/>
          <feColorMatrix in="blur" type="matrix"
            values="0 0 0 0 0  0 0.85 0.85 0 0.85  0 0.85 0.85 0 0.85  0 0 0 0.8 0" result="c"/>
          <feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-amber" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur"/>
          <feColorMatrix in="blur" type="matrix"
            values="1 0 0 0 1  0.65 0 0 0 0.65  0 0 0 0 0.25  0 0 0 0.8 0" result="c"/>
          <feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="bg-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,212,212,0.055)"/>
          <stop offset="100%" stopColor="transparent"/>
        </radialGradient>
      </defs>

      <ellipse cx="260" cy="260" rx="220" ry="220" fill="url(#bg-glow)" opacity="0.65"/>

      {/* Background doodles */}
      <g stroke="rgba(255,255,255,0.022)" strokeWidth="0.5" fill="none">
        <path d="M40 100 Q80 60 120 100 Q160 140 200 100"/>
        <path d="M380 55 Q420 38 440 78 Q460 118 440 138"/>
        <path d="M60 375 Q100 355 110 398 Q120 440 80 450"/>
        <path d="M422 374 Q462 354 472 394 Q482 436 452 456"/>
        <rect x="26" y="198" width="33" height="21" rx="2"/>
        <line x1="26" y1="209" x2="18" y2="209"/>
        <line x1="59" y1="209" x2="67" y2="209"/>
        <rect x="463" y="288" width="27" height="17" rx="2"/>
        <line x1="463" y1="297" x2="455" y2="297"/>
        <circle cx="80" cy="440" r="9"/>
        <circle cx="80" cy="440" r="3.5"/>
        <path d="M438 97 L461 110 L450 133 L427 120 Z"/>
        <line x1="444" y1="103" x2="454" y2="127"/>
        <line x1="433" y1="113" x2="461" y2="113"/>
        <path d="M97 117 L104 111 L117 111 L124 117 L117 123 L104 123 Z"/>
        <line x1="47" y1="310" x2="71" y2="310"/>
        <line x1="59" y1="298" x2="59" y2="322"/>
        <path d="M460 197 Q470 187 483 197 Q493 207 483 217 Q473 227 460 217 Q450 207 460 197Z"/>
        {/* Extra faint inner grid lines */}
        <line x1="175" y1="170" x2="345" y2="170"/>
        <line x1="175" y1="350" x2="345" y2="350"/>
        <line x1="175" y1="170" x2="175" y2="350"/>
        <line x1="345" y1="170" x2="345" y2="350"/>
      </g>

      {/* Traces */}
      {TRACES.map(t => (
        <path
          key={t.id}
          id={`oi-trace-${t.id}`}
          className="oi-trace"
          d={t.d}
          stroke={FAINT}
          strokeWidth="1"
          fill="none"
          opacity="0"
        />
      ))}

      {/* Center chip */}
      <rect x="210" y="210" width="100" height="100" rx="4"
        fill="none" stroke={FAINT} strokeWidth="0.5" opacity="0.22"/>
      <rect x="220" y="220" width="80" height="80" rx="3"
        fill="none" stroke={FAINT} strokeWidth="0.5" opacity="0.12"/>
      <text x="260" y="256" textAnchor="middle"
        fontFamily="Space Mono, monospace" fontSize="7"
        fill="rgba(255,255,255,0.065)" letterSpacing="0.12em">OI//</text>
      <text x="260" y="268" textAnchor="middle"
        fontFamily="Space Mono, monospace" fontSize="5.5"
        fill="rgba(255,255,255,0.04)" letterSpacing="0.12em">v0.1</text>
      {[230,245,260,275,290].map(x => (
        <g key={x}>
          <line x1={x} y1="210" x2={x} y2="200" stroke={FAINT} strokeWidth="0.5" opacity="0.32"/>
          <line x1={x} y1="310" x2={x} y2="320" stroke={FAINT} strokeWidth="0.5" opacity="0.32"/>
        </g>
      ))}

      {/* Nodes */}
      {NODES.map((node, i) => {
        const isHov    = hovered === node.id && !node.satellite;
        const isActive = activeNode === node.id && !node.satellite;
        const color    = getColor(node.color);
        const filterId = node.color === 'amber' ? 'glow-amber' : 'glow-cyan';
        const uid      = `${node.id}-${i}`;

        return (
          <g
            key={uid}
            style={{ cursor: node.satellite ? 'default' : 'pointer' }}
            onMouseEnter={() => !node.satellite && handleEnter(node.id, node.connectedTraces)}
            onMouseLeave={() => !node.satellite && handleLeave(node.id, node.connectedTraces)}
            onClick={() => !node.satellite && onNodeClick(node.id)}
          >
            {/* Outer ring */}
            <circle
              id={`oi-ring-${node.id}`}
              className="oi-node-ring"
              cx={node.cx} cy={node.cy}
              r={node.ringR}
              fill="none"
              stroke={isHov || isActive ? color : FAINT}
              strokeWidth={isHov || isActive ? 1.5 : 1}
              opacity="0"
              style={{
                transition: 'stroke 0.3s, stroke-width 0.3s',
                transformOrigin: `${node.cx}px ${node.cy}px`,
              }}
            />
            {/* Core */}
            <circle
              className="oi-node-core"
              cx={node.cx} cy={node.cy}
              r={node.r}
              fill={isActive ? '#0d0d0d' : '#1A1A1A'}
              stroke={isHov || isActive ? color : FAINT}
              strokeWidth={isHov || isActive ? 1.5 : 1}
              filter={`url(#${filterId})`}
              opacity="0"
              style={{
                transition: 'fill 0.35s, stroke 0.3s, stroke-width 0.3s',
                transformOrigin: `${node.cx}px ${node.cy}px`,
              }}
            />
            {/* Pulse ring */}
            <circle
              className="oi-node-pulse"
              cx={node.cx} cy={node.cy}
              r={4} data-base-r={4}
              fill={color}
              opacity="0"
            />
            {/* Label — always visible */}
            {node.label && !node.satellite && (
              <>
                <rect
                  x={node.cx - (node.label.length * 4.8) / 2 - 4}
                  y={node.cy + (node.labelBelow ? 15 : -38)}
                  width={node.label.length * 4.8 + 8} height={14} rx={2}
                  fill="#0B0B0B"
                  fillOpacity="0.75"
                  style={{ pointerEvents: 'none' }}
                />
                <text
                  x={node.cx} y={node.cy + (node.labelBelow ? 26 : -27)}
                  textAnchor="middle"
                  fontFamily="Space Mono, monospace"
                  fontSize="8.5"
                  fill={isHov || isActive ? color : `${color}99`}
                  letterSpacing="0.13em"
                  style={{ transition: 'fill 0.25s', pointerEvents: 'none' }}
                >
                  {node.label}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
