import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 text-center">
      <h1 className="text-5xl font-bold tracking-tight text-slate-900 mb-6">Software that makes complex operations feel calm.</h1>
      <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">Deep Nova Tech builds intelligent systems, AI-driven platforms, and scalable workflows.</p>
      <Link to="/careers" className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700">View Open Roles</Link>
    </div>
  );
}
