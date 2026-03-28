import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  const activeStyle = ({ isActive }) => 
    isActive ? "text-lime-gym font-black" : "hover:text-lime-gym transition-colors";

  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-6 md:py-8 md:px-12 bg-gradient-to-b from-black/80 to-transparent">
      <Link to="/" className="flex items-center gap-2 scale-90 md:scale-100 origin-left">
        <div className="w-8 h-8 bg-lime-gym rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-black rounded-sm transform rotate-45"></div>
        </div>
        <span className="text-xl font-bold tracking-tighter uppercase whitespace-nowrap">Muscle Major</span>
      </Link>
      
      <div className="hidden md:flex gap-8 text-sm uppercase font-semibold tracking-widest text-white/70">
        <NavLink to="/" className={activeStyle}>Home</NavLink>
        <NavLink to="/amenities" className={activeStyle}>Amenities</NavLink>
        <NavLink to="/classes" className={activeStyle}>Classes</NavLink>
        <NavLink to="/stories" className={activeStyle}>Stories</NavLink>
        <NavLink to="/about" className={activeStyle}>About</NavLink>
      </div>

      <Link to="/join" className="bg-lime-gym text-black px-4 py-2 md:px-6 md:py-2 rounded-full font-bold text-xs md:text-sm uppercase tracking-wider hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(212,255,36,0.3)]">
        Join Now
      </Link>
    </nav>
  );
};

export default Navbar;
