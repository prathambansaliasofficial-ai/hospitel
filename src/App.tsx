import { useEffect, useState } from 'react';
import SimBanner from './components/SimBanner';

const workflows = [
  { path: '/records', title: 'Medical records', description: 'Patient profile, reports and medical timeline.' },
  { path: '/consent', title: 'Consent-based sharing', description: 'Review and control sample cross-hospital record requests.' },
  { path: '/appointments', title: 'Appointments', description: 'Find sample doctors and reserve a demonstration slot.' },
  { path: '/adherence', title: 'Medication adherence', description: 'Track scheduled doses and simulated reminders.' },
  { path: '/generics', title: 'Generic comparison', description: 'Compare illustrative medicine characteristics and prices.' },
  { path: '/delivery', title: 'Medicine delivery', description: 'Follow a simulated medicine order.' }
];

function currentPath() {
  return window.location.hash.replace(/^#/, '') || '/';
}

export default function App() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onHashChange = () => setPath(currentPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const selected = workflows.find((workflow) => workflow.path === path);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SimBanner />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="#/" className="text-2xl font-bold tracking-tight text-teal-800">hospitel</a>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">DEMONSTRATION PROTOTYPE</span>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">
        {selected ? (
          <section aria-labelledby="page-title">
            <a href="#/" className="text-sm font-medium text-teal-700 hover:underline">← All workflows</a>
            <h1 id="page-title" className="mt-5 text-3xl font-bold">{selected.title}</h1>
            <p className="mt-2 max-w-2xl text-slate-600">{selected.description}</p>
            <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500">
              This workflow is a scaffold. Simulated functionality will be added in subsequent tasks.
            </div>
          </section>
        ) : (
          <section aria-labelledby="home-title">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Healthcare access, brought together</p>
            <h1 id="home-title" className="mt-3 max-w-3xl text-4xl font-bold tracking-tight">Your healthcare journey, in one place.</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Explore the six proposed Hospitel workflows. This prototype uses fictional sample information only.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {workflows.map((workflow, index) => (
                <a key={workflow.path} href={`#${workflow.path}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md">
                  <span className="text-xs font-bold text-teal-700">WORKFLOW 0{index + 1}</span>
                  <h2 className="mt-3 text-lg font-semibold">{workflow.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{workflow.description}</p>
                  <span className="mt-5 inline-block text-sm font-semibold text-teal-700">Explore workflow →</span>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-5 text-center text-xs text-slate-500">
        Hospitel · Concept demonstration only · No real healthcare services are connected
      </footer>
    </div>
  );
}
