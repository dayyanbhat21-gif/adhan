import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import NavBar from './NavBar';

export default function Lesson() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;
  
  if (!state || !state.maqamName || !state.adhans) {
     return <div className="p-8 text-center"><p>Lesson not found.</p><button onClick={() => navigate('/learning')} className="mt-4 px-4 py-2 bg-primary text-white rounded">Go Back</button></div>;
  }

  const { maqamName, adhans } = state;

  return (
    <div className="font-body text-on-surface bg-background min-h-screen">
      {/* Dynamic Header */}
      <div className="sticky top-0 z-10 px-6 pt-12 pb-4 bg-surface/80 backdrop-blur-md rounded-b-[32px] shadow-sm mb-6 flex items-center gap-4">
        <button onClick={() => navigate('/learning')} className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
        </button>
        <div>
            <p className="text-secondary opacity-80 text-sm font-medium tracking-wider uppercase mb-1">Lesson</p>
            <h1 className="text-3xl font-display font-bold text-on-surface">Maqam {maqamName}</h1>
        </div>
      </div>

      <main className="px-6 pb-32 max-w-[480px] mx-auto space-y-8">
        
        <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10">
            <h2 className="text-xl font-headline text-primary mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined">info</span> About this Maqam
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-variant">
                Listen closely to the unique melodic progression of Maqam {maqamName}. Pay attention to the subtle modulations and the emotional feeling it invokes. Study the recordings below from renowned Muezzins.
            </p>
        </div>

        <div>
            <h3 className="font-headline text-lg font-bold text-on-surface mb-4">Practice Recordings</h3>
            <div className="space-y-4">
                {adhans.map((adhan, idx) => (
                    <div key={idx} className="bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-5 flex items-center justify-between shadow-sm">
                       <div>
                         <h4 className="font-bold text-primary text-md">{adhan.title}</h4>
                         <p className="text-xs text-on-surface-variant">{adhan.reciterName} • {adhan.location}</p>
                       </div>
                       <Link to="/tutor" state={{ audioUrl: adhan.audioUrl, title: adhan.title, reciterName: adhan.reciterName, location: adhan.location, maqam: maqamName }} className="w-12 h-12 flex items-center justify-center bg-primary text-white rounded-full shadow-md hover:scale-105 active:scale-95 transition-transform">
                          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
                       </Link>
                    </div>
                ))}
            </div>
        </div>
        
      </main>
      <NavBar />
    </div>
  );
}
