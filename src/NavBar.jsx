import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function NavBar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const NavItem = ({ to, icon, label, exactPath }) => {
    const isActive = currentPath === exactPath;

    if (isActive) {
      return (
        <Link to={to} className="flex flex-col items-center justify-center bg-gradient-to-br from-[#154212] to-[#2d5a27] text-white rounded-full w-14 h-14 scale-110 -translate-y-2 transition-all cursor-pointer shadow-lg shadow-[#154212]/30">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
        </Link>
      );
    }

    return (
      <Link to={to} className="flex flex-col items-center justify-center text-stone-500 dark:text-stone-400 p-2 hover:text-[#795900] transition-colors cursor-pointer">
        <span className="material-symbols-outlined">{icon}</span>
        <span className="font-label text-[10px] uppercase tracking-[0.05rem] mt-1">{label}</span>
      </Link>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-2 pb-6 pt-2 bg-[#f9f9f7]/80 dark:bg-stone-900/80 backdrop-blur-xl z-50 rounded-t-[32px] border-t border-[#c2c9bb]/20 shadow-[0_-8px_32px_rgba(26,28,27,0.04)]">
      <NavItem to="/" icon="home" label="Home" exactPath="/" />
      <NavItem to="/learning" icon="school" label="Learn" exactPath="/learning" />
      <NavItem to="/player" icon="play_circle" label="Listen" exactPath="/player" />
      <NavItem to="/upload" icon="mic" label="Upload" exactPath="/upload" />
      <NavItem to="/profile" icon="person" label="Profile" exactPath="/profile" />
    </nav>
  );
}
