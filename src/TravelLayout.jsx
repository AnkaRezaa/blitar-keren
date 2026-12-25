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
      const festivals = page.querySelectorAll('.festival');
      festivals.forEach((card, i) => {
        const spread = i - 1;
        gsap.from(card, {
          xPercent: () => window.innerWidth >= 768 ? -82 * spread : 12 * spread,
          rotation: spread * 12, y: 64, scale: .84,
          ease: 'power2.out',
          scrollTrigger: { trigger: card.parentElement, start: 'top 88%', end: 'top 32%', scrub: .45, invalidateOnRefresh: true },
        });
      });
      const atlas = page.querySelector('#atlas');
      if (atlas) gsap.from(atlas, {
        clipPath: 'inset(0 18% 0 18% round 160px)', ease: 'power2.out',
        scrollTrigger: { trigger: atlas, start: 'top 96%', end: 'top 55%', scrub: .4 },
      });
      page.querySelectorAll('.field-note img,.journal-card img.object-cover').forEach(image => {
        gsap.fromTo(image, { scale: 1.18, yPercent: -6 }, {
          scale: 1.18, yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: .55 },
        });
      });
      if (pathname !== '/') {
        gsap.fromTo('.batik-wipe', { scaleY: 1 }, {
          scaleY: 0, duration: .68, stagger: .065, ease: 'power3.inOut',
        });
      }
      const heading = page.querySelector('h1:not(.journey h1), .ticket-shell h2, .login-panel h2');
      if (heading) gsap.from(heading, { y: 32, opacity: 0, ease: 'power3.out', duration: .7 });
      const panels = page.querySelectorAll('.travel-block h2, .field-note, .review-entry, .journal-card, .feature-tile');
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
    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      // Delegate so newly filtered cards and new gallery pages respond too.
      const page = root.current;
      let active;
      let tiltX, tiltY;
      function reset() {
        if (!active) return;
        tiltX(0);
        tiltY(0);
        active = null;
      }
      function move(event) {
        const card = event.target.closest('.place, .shore, .field-note, .review-entry');
        if (card !== active) {
          reset();
          if (!card) return;
          active = card;
          const options = { duration: .45, ease: 'power3.out' };
          tiltX = gsap.quickTo(card, 'rotationX', options);
          tiltY = gsap.quickTo(card, 'rotationY', options);
        }
        if (!card) return;
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        tiltX((.5 - y) * 10);
        tiltY((x - .5) * 13);
        card.style.setProperty('--shine-x', x * 100 + '%');
        card.style.setProperty('--shine-y', y * 100 + '%');
      }
      page.addEventListener('pointermove', move);
      page.addEventListener('pointerleave', reset);
      return () => {
        page.removeEventListener('pointermove', move);
        page.removeEventListener('pointerleave', reset);
        page.querySelectorAll('.place,.shore,.field-note,.review-entry').forEach(card => {
          gsap.killTweensOf(card, 'rotationX,rotationY');
          card.style.removeProperty('--shine-x');
          card.style.removeProperty('--shine-y');
          gsap.set(card, { rotationX: 0, rotationY: 0 });
        });
      };
    }, root);
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(root.current);
    return () => { observer.disconnect(); media.revert(); };
  }, [pathname]);

  return <div className="travel" ref={root}>
    <div aria-hidden="true" className="route-progress" />
    <div className="batik-curtain" aria-hidden="true">
      {[0,1,2,3,4].map(panel => <div key={panel} className="batik-wipe" />)}
    </div>
    {children}
  </div>;
}
