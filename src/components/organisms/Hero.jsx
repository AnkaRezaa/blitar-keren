import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import film from '../../assets/Video/Menyusuri Untaian Sejarah dan Keindahan Alam di Kota Blitar.mp4';
import coast from '../../assets/images/pantai-peh-pulo.jpg';
import temple from '../../assets/images/candi penataran.jpg';
import summit from '../../assets/images/gunung kelud.jpg';
import './BlitarHero.css';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  { title: 'Blitar', label: 'The film', photo: coast, copy: 'From ancient temples to the southern coast, discover a different side of East Java.' },
  { title: 'Peh Pulo', label: 'Coast', photo: coast, copy: 'Follow the southern coast to white sand and rocky islands just offshore.' },
  { title: 'Penataran', label: 'Heritage', photo: temple, copy: 'Look closely at the carved stone panels of the Penataran temple complex.' },
  { title: 'Kelud', label: 'Highlands', photo: summit, copy: 'Trade the coast for volcanic ridges and the cool air of Mount Kelud.' },
];

export default function Hero() {
  const root = useRef(null);
  const movie = useRef(null);
  const [index, select] = useState(0);
  const [paused, setPaused] = useState(true);
  const scene = scenes[index];

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('.journey-view', {
        yPercent: 14, scale: 1.15, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: .45 },
      });
      gsap.from('.journey-controls button', { y: 20, opacity: 0, stagger: .07, duration: .55 });
      root.current.parentElement.querySelectorAll('section:not(#beranda) h2').forEach(title => {
        gsap.from(title, { y: 28, opacity: 0, duration: .65,
          scrollTrigger: { trigger: title, start: 'top 95%', once: true } });
      });
    }, root);
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    const video = movie.current;
    if (index || window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
    else video.play().catch(() => setPaused(true));
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.journey-picture', { scale: 1.12, opacity: .35, duration: 1.1 })
        .from('.journey-name', { yPercent: 108, duration: .85 }, 0)
        .from('.journey-copy', { y: 16, opacity: 0, duration: .5 }, .18);
    }, root);
    return () => media.revert();
  }, [index]);

  return (
    <section id="beranda" className="journey" ref={root}>
      <div className="journey-view" aria-hidden="true">
        <div className="journey-picture">
          <video ref={movie} muted playsInline loop poster={coast} src={film}
            onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
          {index !== 0 && <img src={scene.photo} alt="" />}
        </div>
      </div>
      <div className="journey-text">
        <div className="journey-kicker">East Java &nbsp; / &nbsp; Indonesia</div>
        <div aria-live="polite">
          <h1><span className="journey-name">{scene.title}<b>.</b></span></h1>
          <p className="journey-copy">{scene.copy}</p>
        </div>
        <Link to="/destination">Explore destinations &nbsp; ↗</Link>
      </div>
      <div className="journey-controls" role="group" aria-label="Choose a view of Blitar">
        {scenes.map(({ label }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => select(i)}>
            <small>0{i + 1}</small>{label}
          </button>
        ))}
        {index === 0 && <button className="journey-pause" onClick={() =>
          paused ? movie.current.play().catch(() => setPaused(true)) : movie.current.pause()}>
          {paused ? '▶ Play' : 'Ⅱ Pause'}
        </button>}
      </div>
    </section>
  );
}

