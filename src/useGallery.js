import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function useGallery(items) {
  const containerRef = useRef(null);
  const direction = useRef(0);
  const [page, setPage] = useState(0);
  const size = 3;
  const count = Math.ceil(items.length / size);
  const turn = step => {
    direction.current = step;
    setPage(current => (current + step + count) % count);
  };

  useLayoutEffect(() => {
    if (!direction.current) return;
    const gallery = containerRef.current;
    gallery.scrollLeft = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.from(gallery.children, {
        x: direction.current * 45, opacity: .15, duration: .55,
        stagger: .06, ease: 'power3.out', clearProps: 'opacity,transform',
      });
    }, gallery);
    return () => context.revert();
  }, [page]);

  return {
    containerRef,
    visible: items.slice(page * size, (page + 1) * size),
    nextPage: () => turn(1),
    prevPage: () => turn(-1),
  };
}
