import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function usePanel(isOpen) {
  const panelRef = useRef(null);
  const prevOpen = useRef(false);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    if (isOpen && !prevOpen.current) {
      // Slide in
      gsap.fromTo(
        el,
        { x: '100%' },
        {
          x: '0%',
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
      // Stagger panel content
      gsap.fromTo(
        el.querySelectorAll('.panel-animate'),
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          delay: 0.2,
        }
      );
    } else if (!isOpen && prevOpen.current) {
      // Slide out
      gsap.to(el, {
        x: '100%',
        duration: 0.35,
        ease: 'power2.in',
      });
    }

    prevOpen.current = isOpen;
  }, [isOpen]);

  return panelRef;
}
