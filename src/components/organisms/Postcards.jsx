import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { destinations } from '../../destinations';
import './Postcards.css';

gsap.registerPlugin(ScrollTrigger);

const stops = [
  { place: destinations[0], tag: 'Highlands', line: 'Start above the clouds.' },
  { place: destinations[1], tag: 'Heritage', line: 'Trace history in stone.' },
  { place: destinations[5], tag: 'Coast', line: 'Follow the waves south.' },
];

export default function Postcards() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 620px)', () => {
      const scope = root.current;
      const cards = scope.querySelectorAll('.postcard');
      const points = scope.querySelectorAll('.route-stop');
      const route = scope.querySelector('.route-ink');
      const stage = scope.querySelector('.postcard-stage');
      const track = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scope, start: 'top top', end: 'bottom bottom', scrub: true,
          invalidateOnRefresh: true,
        },
      });
      // Move the stage with the viewport without changing the site's scroll containers.
      track.to(stage, { y: () => scope.offsetHeight - stage.offsetHeight, duration: 2 }, 0);
      track.fromTo(route, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2 }, 0);
      cards.forEach((card, i) => {
        if (i) {
          track.fromTo(card, { yPercent: 150, rotation: 24 }, {
            yPercent: 0, rotation: i === 1 ? 4 : -2, duration: .78, ease: 'power2.inOut',
          }, i - .92);
          track.to(points[i], { opacity: 1, x: 12, duration: .26 }, i - .55);
        }
        if (i < cards.length - 1) {
          track.to(card, { scale: .9, rotation: i ? 11 : -11, duration: .65 }, i + .15);
          track.to(points[i], { opacity: .58, x: 0, duration: .26 }, i + .45);
        }
      });
    }, root);
    media.add('(prefers-reduced-motion: no-preference) and ((max-width: 899px) or (max-height: 619px))', () => {
      root.current.querySelectorAll('.postcard').forEach((card, i) => {
        gsap.from(card, {
          xPercent: i % 2 ? 36 : -36, rotation: i % 2 ? 12 : -12, opacity: .35,
          scrollTrigger: { trigger: card, start: 'top 98%', end: 'center 68%', scrub: .35 },
        });
      });
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section className="postcards" ref={root} aria-labelledby="postcard-title">
      <div className="postcard-stage">
        <div className="postcard-index">
          <small>East Java &nbsp; / &nbsp; Indonesia</small>
          <h2 id="postcard-title">Postcards <br />from <em>Blitar.</em></h2>
          <div className="postcard-route">
            <svg viewBox="0 0 48 160" aria-hidden="true">
              <path d="M12 10 C76 30 -20 56 12 80 S48 116 12 150" />
              <path className="route-ink" pathLength="1" d="M12 10 C76 30 -20 56 12 80 S48 116 12 150" />
              {[10,80,150].map(y => <circle key={y} cx="12" cy={y} r="5" />)}
            </svg>
            {stops.map(({ place, tag }, i) => (
              <Link key={place.id} className="route-stop" to="/detail-stories"
                onClick={() => localStorage.setItem('selectedDestination', JSON.stringify(place))}>
                <small>0{i+1} / {tag}</small>
                {place.title} ↗
              </Link>
            ))}
          </div>
        </div>
        <div className="postcard-stack">
          {stops.map(({ place, line }, i) => (
            <figure className="postcard" key={place.id}>
              <img src={place.image} alt={place.title} loading="lazy" />
              <figcaption>{line}<small>0{i+1} / 03</small></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
