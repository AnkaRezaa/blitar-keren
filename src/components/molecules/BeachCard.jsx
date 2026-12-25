import { Link } from 'react-router-dom';
import { destinations } from '../../destinations';

export default function BeachCard({ title, image }) {
  const place = destinations.find(item => item.title === title);
  const content = <><img src={image} alt="" loading="lazy" /><span>{title} ↗</span></>;
  if (place) return <Link className="shore" to="/detail-stories"
    onClick={() => localStorage.setItem('selectedDestination', JSON.stringify(place))}>{content}</Link>;
  const query = (title === 'Peh Beach' ? 'Peh Pulo Beach' : title) + ', Blitar';
  return <a className="shore" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)}
    target="_blank" rel="noreferrer">{content}<small>Google Maps ↗</small></a>;
}
