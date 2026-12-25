import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TravelLayout({ children }) {
  const root = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const page = root.current;
      const heading = page.querySelector('h1:not(.journey h1), .ticket-shell h2, .login-panel h2');
      if (heading) gsap.from(heading, { y: 32, opacity: 0, ease: 'power3.out', duration: .7 });
      const panels = page.querySelectorAll('.festival, .travel-block h2, .field-note, .review-entry, .journal-card, .atlas, .feature-tile');
      if (panels.length) ScrollTrigger.batch(panels, {
        start: 'top 96%', once: true,
        onEnter: group => gsap.from(group, {
          y: 32, opacity: .3, duration: .7, ease: 'power3.out', stagger: .06,
          clearProps: 'transform,opacity'
        })
      });
      gsap.to('.route-progress', { scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true } });
      const cover = page.querySelector('.landscape img');
      if (cover) gsap.to(cover, { scale: 1.16, yPercent: 7, ease: 'none',
        scrollTrigger: { trigger: cover.parentElement, start: 'top top', end: 'bottom top', scrub: .5 } });
    }, root);
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(root.current);
    return () => { observer.disconnect(); media.revert(); };
  }, [pathname]);

  return <div className="travel" ref={root}>
    <div aria-hidden="true" className="route-progress" />
    {children}
  </div>;
}
