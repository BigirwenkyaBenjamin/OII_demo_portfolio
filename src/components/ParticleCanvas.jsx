import { useRef } from 'react';
import { useParticles } from '../hooks/useParticles';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  useParticles(canvasRef);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
