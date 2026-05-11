import React, { useEffect } from 'react';
import DissolutionAgreement from './Dissolution';
import CoFounderSafeKit from './SafeKit';

const pages = [
  { hash: 'dissolution', label: { ar: 'اتفاقية الإنهاء / Dissolution', fr: 'Dissolution' }, component: DissolutionAgreement, title: 'Anaqio — Dissolution Agreement' },
  { hash: 'safekit', label: { ar: 'دليل الشراكة الآمن / Safe Kit', fr: "Guide de Sécurité" }, component: CoFounderSafeKit, title: 'Anaqio — Co-Founder Safe Kit' },
];

export interface Page {
  hash: string;
  label: { ar: string; fr: string };
  component: React.ComponentType;
  title: string;
}

const App: React.FC = () => {
  const hash = (window.location.hash || '#dissolution').replace('#', '');
  const page = pages.find(p => p.hash === hash) ?? pages[0];
  const PageComponent = page.component;

  useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  const handleNav = (targetHash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = targetHash;
  };

  return (
    <div dir="ltr" lang="en">
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200 print:hidden">
        <div className="max-w-5xl mx-auto px-4">
          <ul className="flex flex-col sm:flex-row gap-2 py-3">
            {pages.map(p => (
              <li key={p.hash}>
                <a
                  href={`#${p.hash}`}
                  onClick={handleNav(p.hash)}
                  className={`inline-flex flex-col md:flex-row items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    hash === p.hash
                      ? 'bg-slate-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span dir="rtl" lang="ar" className="font-arabic">{p.label.ar}</span>
                  <span className="text-[10px] text-gray-400">/</span>
                  <span dir="ltr" lang="fr" className="font-sans">{p.label.fr}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <PageComponent />
    </div>
  );
};

export default App;