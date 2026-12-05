import { JobBoardEmbed } from '../components/careers/JobBoardEmbed';

export function CareersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Careers at Deep Nova Tech</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">Build things that matter, with people who care. Check out our open positions below.</p>
      </div>
      <JobBoardEmbed />
    </div>
  );
}
