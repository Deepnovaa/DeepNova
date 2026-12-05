import { Link } from 'react-router-dom';
import { COMPANY } from '../../constants';

interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label={`${COMPANY.name} — home`}
      className={`inline-flex items-center gap-2.5 rounded-md font-bold text-slate-900 ${className}`}
    >
      <img 
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="Deep Nova Tech Logo" 
        className="h-10 w-auto object-contain rounded-lg" 
      />
      <span className="text-xl tracking-tight">{COMPANY.name}</span>
    </Link>
  );
}
