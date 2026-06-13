import { useCursor } from '../hooks/useCursor';

export default function Cursor() {
  useCursor();

  return (
    <div
      id="oi-cursor"
      aria-hidden="true"
      className="fixed pointer-events-none z-[9999] rounded-full mix-blend-screen"
      style={{
        width: 6,
        height: 6,
        background: '#00D4D4',
        transform: 'translate(-50%, -50%)',
        opacity: 0.85,
        transition: 'width 0.2s, height 0.2s, opacity 0.2s',
        top: 0,
        left: 0,
      }}
    />
  );
}
