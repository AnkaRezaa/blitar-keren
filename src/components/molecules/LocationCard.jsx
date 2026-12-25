import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { destinations } from '../../destinations';
import { useSaved } from '../../useSaved';

export default function LocationCard({ image, title, subtitle }) {
  const place = destinations.find(item => item.title === title);
  const [saved, toggle] = useSaved();
  const marked = saved.includes(title);
  return (
    <article className="place">
      <Link to="/detail-stories" onClick={() => localStorage.setItem('selectedDestination',
        JSON.stringify(place || { title, image, subtitle }))}>
        <img src={image} alt="" loading="lazy" />
        <div>
          <small>{subtitle || place?.subtitle || 'Blitar, East Java'}</small>
          <h3>{title}</h3>
          <span>Lihat ↗</span>
        </div>
      </Link>
      <button type="button" aria-label={'Save ' + title} aria-pressed={marked} onClick={() => toggle(title)}>
        {marked ? <FaHeart /> : <FaRegHeart />}
      </button>
    </article>
  );
}
