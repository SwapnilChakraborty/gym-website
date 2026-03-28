import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Calendar, Star, Info } from 'lucide-react';

const MobileNav = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/amenities', icon: Dumbbell, label: 'Gym' },
    { to: '/classes', icon: Calendar, label: 'Classes' },
    { to: '/stories', icon: Star, label: 'Stories' },
    { to: '/about', icon: Info, label: 'About' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-black/90 backdrop-blur-lg border-t border-white/10 md:hidden z-50 px-4 py-2 flex justify-between items-center">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 transition-all duration-300 ${
              isActive ? 'text-lime-gym transform -translate-y-1' : 'text-white/50'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <item.icon 
                size={20} 
                className={isActive ? 'drop-shadow-[0_0_8px_rgba(212,255,36,0.5)]' : ''} 
              />
              <span className="text-[10px] uppercase font-bold tracking-tighter">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default MobileNav;
