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
  const [previous, setPrevious] = useState(-1);
  const origin = useRef('50% 52%');

  function switchScene(event, next) {
    if (next === index) return;
    const rect = root.current.getBoundingClientRect();
    const button = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? event.clientX : button.left + button.width / 2;
    const y = event.detail ? event.clientY : button.top + button.height / 2;
    origin.current = ((x - rect.left) / rect.width * 100) + '% ' +
      ((y - rect.top) / rect.height * 100) + '%';
    setPrevious(index);
    select(next);
  }
  const [paused, setPaused] = useState(true);
  const scene = scenes[index];

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('.journey-stamp svg', {
        rotation: 150, ease: 'none',
        scrollTrigger: {trigger: root.current, start: 'top top', end: 'bottom top', scrub: .45},
      });
      gsap.to('.journey-view', {
        yPercent: 14, scale: 1.15, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: .45 },
      });
      gsap.from('.journey-controls button', { y: 20, opacity: 0, stagger: .07, duration: .55 });
    }, root);
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    const video = movie.current;
    if (index || window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
    else video.play().catch(() => setPaused(true));
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const layers = root.current.querySelectorAll('.journey-picture > *');
      const point = origin.current;
      const intro = previous < 0;
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.fromTo(layers[index], {
        clipPath: 'circle(' + (intro ? '8%' : '0%') + ' at ' + point + ')',
      }, {
        clipPath: 'circle(148% at ' + point + ')', duration: 1.25, ease: 'power3.inOut',
        clearProps: 'clipPath',
      }, 0);
      timeline.from('.journey-letter', {
        yPercent: 120, rotation: 12, duration: .85, stagger: .052,
        transformOrigin: '0 100%', ease: 'power4.out',
      }, .24);
      timeline.from('.journey-copy', { y: 26, opacity: 0, duration: .65 }, .52);
      if (intro) timeline.from('.journey-kicker, .journey-text a', { opacity: 0, y: 20, stagger: .12 }, .35);
    }, root);
    return () => media.revert();
  }, [index, previous]);

  return (
    <section id="beranda" className="journey" ref={root}>
      <div className="journey-view" aria-hidden="true">
        <div className="journey-picture">
          <video className={index === 0 ? "in-view" : previous === 0 ? "behind" : ""} ref={movie} muted playsInline loop poster={coast} src={film}
            onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
          {scenes.slice(1).map(({ photo }, i) => (
            <img key={photo} src={photo} alt=""
              className={index === i + 1 ? 'in-view' : previous === i + 1 ? 'behind' : ''} />
          ))}
        </div>
      </div>
      <div className="journey-text">
        <div className="journey-kicker">East Java &nbsp; / &nbsp; Indonesia</div>
        <div aria-live="polite">
          <h1 aria-label={scene.title}>
            <span className="journey-name" aria-hidden="true" key={scene.title}>
              {Array.from(scene.title).map((char, i) => (
                <span className="journey-letter" key={i}>{char === ' ' ? '\u00a0' : char}</span>
              ))}<b className="journey-letter">.</b>
            </span>
          </h1>
          <p className="journey-copy">{scene.copy}</p>
        </div>
        <Link to="/destination">Explore destinations &nbsp; ↗</Link>
      </div>
      <a className="journey-stamp" href="#atlas" aria-label="Explore Blitar on the map">
        <svg viewBox="0 0 140 140" aria-hidden="true">
          <defs><path id="stamp-ring" d="M70,70m-51,0a51,51 0 1,1 102,0a51,51 0 1,1 -102,0"/></defs>
          <text><textPath href="#stamp-ring" textLength="317">EXPLORE BLITAR • EAST JAVA • </textPath></text>
        </svg>
        <span aria-hidden="true">↓</span>
      </a>
      <div className="journey-controls" role="group" aria-label="Choose a view of Blitar">
        {scenes.map(({ label }, i) => (
          <button key={label} aria-pressed={index === i} onClick={event => switchScene(event, i)}>
            <img src={scenes[i].photo} alt="" /><small>0{i + 1}</small>{label}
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

