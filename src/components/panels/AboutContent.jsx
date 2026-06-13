export default function AboutContent() {
  return (
    <div>
      <div className="panel-animate mb-7">
        <p className="font-mono text-[9px] text-muted uppercase tracking-[0.15em] mb-3">Who</p>
        <p className="text-[13.5px] leading-[1.8] text-white/60 font-light">
          Computer science student, programmer, writer, photographer, and creative thinker.
          I find beauty in the overlap between logic and chaos.
        </p>
      </div>

      <div className="panel-animate border-l-2 border-cyan pl-4 my-6">
        <p className="font-display text-[15px] font-semibold text-white/90 leading-[1.45]">
          "Order in Insanity — not the absence of chaos, but the architecture within it."
        </p>
      </div>

      <div className="panel-animate p-4 border border-faint rounded-[3px] bg-bg-2/50">
        <p className="font-mono text-[8.5px] text-amber uppercase tracking-[0.15em] mb-2">Work in progress</p>
        <p className="text-[12.5px] leading-[1.75] text-white/45 font-light">
          This section is still being written. Check back soon.
        </p>
      </div>
    </div>
  );
}
