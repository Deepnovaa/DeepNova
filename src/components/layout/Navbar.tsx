import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../constants';
import { Logo } from './Logo';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden md:flex gap-6">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'text-indigo-600 font-medium' : 'text-slate-600 hover:text-slate-900'}>{l.label}</NavLink>
          ))}
        </nav>
        <Link to="/contact" className="hidden md:block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Get in Touch</Link>
      </div>
    </header>
  );
}
