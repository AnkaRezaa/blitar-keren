import { Link } from 'react-router-dom';
import brand from '../../assets/images/Branding Blitar 2.png';
import React from 'react';

function Footer() {
  return (
    <footer className="bg-[#CC1720] text-white py-8 w-full">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-center text-center">
          <img 
            src={brand} 
            alt="Blitar Tourism Logo" 
            className="h-20 w-[100px] transition-opacity duration-300 brightness-0 invert" 
          />
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/destination">Destination</Link>
            <Link to="/stories">Stories</Link>
            <Link to="/reviews">Reviews</Link>
            <button onClick={() => window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}>Back to top ↑</button>
          </div>
          <p className="text-sm font-medium mb-2">© 2023 Blitar Keren. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
