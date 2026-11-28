import { useEffect } from 'react';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function ParallaxController() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 760px)');
    const active = new Set<HTMLElement>();
    let frame = 0;

    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax-layer]'));
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const layer = entry.target as HTMLElement;
          if (entry.isIntersecting) active.add(layer);
          else active.delete(layer);
        });
        schedule();
      },
      { rootMargin: '15% 0px' },
    );

    const update = () => {
      frame = 0;
      if (motion.matches) return;
      const viewportCenter = innerHeight / 2;
      const mobileFactor = compact.matches ? 0.68 : 1;
      active.forEach(layer => {
        const bounds = layer.getBoundingClientRect();
        const speed = Number(layer.dataset.parallaxSpeed ?? 0.04) * mobileFactor;
        const limit = Number(layer.dataset.parallaxMax ?? 18) * mobileFactor;
        const layerCenter = bounds.top + bounds.height / 2;
        const shift = clamp((viewportCenter - layerCenter) * speed, -limit, limit);
        layer.style.setProperty('--parallax-shift', `${shift.toFixed(1)}px`);
      });
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const reset = () => {
      layers.forEach(layer => layer.style.removeProperty('--parallax-shift'));
      if (!motion.matches) schedule();
    };

    layers.forEach(layer => observer.observe(layer));
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', reset);
    compact.addEventListener('change', schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      layers.forEach(layer => layer.style.removeProperty('--parallax-shift'));
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', reset);
      compact.removeEventListener('change', schedule);
    };
  }, []);

  return null;
}
