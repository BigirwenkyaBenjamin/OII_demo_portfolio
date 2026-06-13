export default function Nav({ onLogoClick }) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-9 py-5 pointer-events-none"
      aria-label="Main navigation"
    >
      <button
        id="oi-nav-logo"
        onClick={onLogoClick}
        className="font-display text-[12px] font-bold tracking-[0.22em] text-cyan uppercase
          pointer-events-auto opacity-0 hover:opacity-70 transition-opacity bg-transparent border-0 cursor-pointer"
        aria-label="Return to brain view"
      >
        OI∕∕
      </button>

      <div
        id="oi-nav-hint"
        className="font-mono text-[9px] text-muted tracking-[0.14em] uppercase opacity-0"
        aria-hidden="true"
      >
        [ Click nodes to explore ]
      </div>
    </nav>
  );
}
