import { COMPANY } from '../../constants';
export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10 mt-auto">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
      </div>
    </footer>
  );
}
