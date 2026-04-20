import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listAdhans, createAdhan } from "@firebasegen/default-connector";
import NavBar from './NavBar';

export default function Home() {
  const [adhans, setAdhans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredAdhans = adhans.filter(adhan => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Makkah') return adhan.location.toLowerCase().includes('makkah') || adhan.location.toLowerCase().includes('haram');
    if (selectedFilter === 'Madinah') return adhan.location.toLowerCase().includes('madinah') || adhan.location.toLowerCase().includes('nabawi');
    if (selectedFilter === 'Ottoman Heritage') return (adhan.maqam || '').toLowerCase().includes('nahawand') || adhan.location.toLowerCase().includes('aqsa');
    if (selectedFilter === 'Modern Styles') return (adhan.maqam || '').toLowerCase().includes('kurd') || (adhan.maqam || '').toLowerCase().includes('saba');
    return true;
  });


  useEffect(() => {
    const fetchAdhans = async () => {
      const fallbackData = [
        {
          id: '1',
          title: "Friday Fajr Adhan",
          reciterName: "Sheikh Ali Ahmed Mulla",
          location: "Masjid al-Haram, Makkah",
          audioUrl: "/sounds/mulla_fajr.mp3",
          fileName: "mulla_fajr.mp3",
          contentType: "audio/mp3",
          maqam: "Hijaz",
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: "Maghrib Adhan",
          reciterName: "Muhammad Marwan",
          location: "Masjid Nabawi",
          audioUrl: "/sounds/nabawi_maghrib.mp3",
          fileName: "nabawi_maghrib.mp3",
          contentType: "audio/mp3",
          maqam: "Bayati",
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: "Fajr Adhan",
          reciterName: "Mishary Rashid Alafasy",
          location: "Kuwait",
          audioUrl: "/sounds/mishary_fajr.mp3",
          fileName: "mishary_fajr.mp3",
          contentType: "audio/mp3",
          maqam: "Hijaz",
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          title: "Beautiful Adhan",
          reciterName: "Mufti Menk",
          location: "Zimbabwe",
          audioUrl: "/sounds/mufti_menk.mp3",
          fileName: "mufti_menk.mp3",
          contentType: "audio/mp3",
          maqam: "Bayati",
          createdAt: new Date().toISOString()
        },
        {
          id: '5',
          title: "Adhan from Al-Aqsa",
          reciterName: "Unknown Muezzin",
          location: "Masjid Al-Aqsa",
          audioUrl: "/sounds/aqsa.mp3",
          fileName: "aqsa.mp3",
          contentType: "audio/mp3",
          maqam: "Nahawand",
          createdAt: new Date().toISOString()
        },
        {
          id: '6',
          title: "Emotional Adhan",
          reciterName: "Mohamed Tarek",
          location: "Egypt",
          audioUrl: "/sounds/mohamed_tarek.mp3",
          fileName: "mohamed_tarek.mp3",
          contentType: "audio/mp3",
          maqam: "Kurd",
          createdAt: new Date().toISOString()
        },
        {
          id: '7',
          title: "Heart Soothing Adhan",
          reciterName: "Sheikh Mohammed Al Ghazali",
          location: "Unknown",
          audioUrl: "/sounds/al_ghazali.mp3",
          fileName: "al_ghazali.mp3",
          contentType: "audio/mp3",
          maqam: "Saba",
          createdAt: new Date().toISOString()
        },
        {
          id: '8',
          title: "Emotional Adhan",
          reciterName: "Unknown Muezzin",
          location: "Unknown",
          audioUrl: "/sounds/emotional_unknown.mp3",
          fileName: "emotional_unknown.mp3",
          contentType: "audio/mp3",
          maqam: "Saba",
          createdAt: new Date().toISOString()
        },
        {
          id: '9',
          title: "The Call to Prayer",
          reciterName: "Omar Hisham Al Arabi",
          location: "Egypt",
          audioUrl: "/sounds/omar_hisham.mp3",
          fileName: "omar_hisham.mp3",
          contentType: "audio/mp3",
          maqam: "Nahawand",
          createdAt: new Date().toISOString()
        },
        {
          id: '10',
          title: "Beautiful Adhan",
          reciterName: "Unknown Muezzin",
          location: "Unknown",
          audioUrl: "/sounds/beautiful_unknown.mp3",
          fileName: "beautiful_unknown.mp3",
          contentType: "audio/mp3",
          maqam: "Bayati",
          createdAt: new Date().toISOString()
        }
      ];

      try {
        // Force use of local fallback data since database contains old noisy YouTube links
        setAdhans(fallbackData);
      } catch (e) {
        console.error("Error fetching adhans:", e);
        setAdhans(fallbackData);
      } finally {
        setLoading(false);
      }
    };
    fetchAdhans();
  }, []);

  return (
    <div className="font-body text-on-surface bg-background">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-gradient-to-b from-[#f4f4f2] to-[#f9f9f7] flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary cursor-pointer hover:opacity-80 transition-opacity">menu</span>
          <h1 className="text-2xl font-headline italic tracking-tighter text-primary dark:text-emerald-400">Digital Sanctuary</h1>
        </div>
        <div className="flex items-center gap-4">

          <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border-2 border-outline-variant/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-outline-variant">person</span>
          </div>
        </div>
      </header>

      <main className="pb-32 pattern-bg min-h-screen">
        {/* Hero Section */}
        <section className="px-6 pt-8 pb-12">
          <div className="max-w-4xl mx-auto">
            <p className="font-label text-[10px] uppercase tracking-[0.15rem] text-secondary mb-4">Daily Selection</p>
            <h2 className="font-headline text-5xl md:text-6xl text-primary leading-tight mb-8">Sacred Stillness in <br />Every Breath.</h2>
            {/* Search Bar */}
            <div className="relative max-w-2xl group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input className="w-full bg-surface-container-highest/50 backdrop-blur-md border-b-2 border-outline/20 focus:border-primary focus:ring-0 py-5 pl-14 pr-6 rounded-t-2xl transition-all font-body text-on-surface placeholder:text-outline-variant" placeholder="Search by Mu'adhin or Masjid..." type="text" />
            </div>

            <Link to="/upload" className="block mt-8 p-6 bg-primary-container/10 border border-primary/10 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative group cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-primary text-on-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-3xl">mic</span>
                </div>
                <div>
                  <h4 className="font-headline text-xl text-primary">Share your voice</h4>
                  <p className="text-sm text-on-surface-variant">Upload an Adhan recording to the sanctuary.</p>
                </div>
              </div>
              <button className="px-6 py-3 bg-primary text-on-primary rounded-xl font-label text-sm font-bold uppercase tracking-widest hover:shadow-lg hover:shadow-primary/20 transition-all relative z-10">
                Record or Upload
              </button>
              <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-primary/5 text-9xl pointer-events-none select-none">music_note</span>
            </Link>
          </div>
        </section>

        {/* Category Filters */}
        <section className="px-6 mb-12">
          <div className="max-w-4xl mx-auto flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {['All', 'Makkah', 'Madinah', 'Modern Styles', 'Ottoman Heritage'].map(filter => (
              <button 
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-6 py-3 rounded-full font-label text-sm whitespace-nowrap transition-all duration-300 ${
                  selectedFilter === filter 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105' 
                    : 'bg-surface-container-lowest text-on-surface border border-outline-variant/20 hover:border-primary/40'
                }`}>
                {filter === 'All' ? 'All Recordings' : filter}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Bento Grid */}
        <section className="px-6 mb-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Featured Card */}
            <div className="md:col-span-2 relative aspect-[16/10] rounded-[32px] overflow-hidden group">
              <img src="/images/makkah.png" alt="Masjid al-Haram" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                <div>
                  <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded-full mb-3 uppercase tracking-wider">Most Listened</span>
                  <h3 className="font-headline text-3xl text-white mb-1">Sheikh Ali Ahmed Mulla</h3>
                  <p className="text-white/80 font-body text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">location_on</span> Masjid al-Haram, Makkah
                  </p>
                </div>
                <Link to="/player" state={{ audioUrl: "/sounds/mulla_fajr.mp3", title: "Sheikh Ali Ahmed Mulla", reciterName: "Sheikh Ali Ahmed Mulla", location: "Masjid al-Haram, Makkah" }} className="w-16 h-16 bg-white text-primary rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </Link>
              </div>
            </div>

            {/* Secondary Featured Card */}
            <div className="bg-secondary-container rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden group">
              <img src="/images/madinah.png" alt="Masjid Nabawi" className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b3b33]/95 to-[#1b3b33]/40"></div>
              <div className="relative z-10">
                <h4 className="font-headline text-2xl text-on-secondary-container mb-2">Maghrib Adhan</h4>
                <p className="text-on-secondary-container/70 text-sm mb-6">A serene start to the evening from Masjid Nabawi.</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border-2 border-on-secondary-container/20">
                    <span className="material-symbols-outlined text-primary">person</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-secondary-container">Muhammad Marwan</p>
                    <p className="text-xs text-on-secondary-container/60">Bayati Maqam</p>
                  </div>
                </div>
              </div>
              <Link to="/player" state={{ audioUrl: "/sounds/nabawi_maghrib.mp3", title: "Maghrib Adhan", reciterName: "Muhammad Marwan", location: "Masjid Nabawi" }} className="mt-8 py-4 px-6 bg-emerald-500 text-white rounded-2xl flex items-center justify-center gap-2 font-bold hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20 transition-all z-10 relative w-fit">
                <span className="material-symbols-outlined">play_circle</span>
                Listen Now
              </Link>
            </div>
          </div>
        </section>

        {/* Recordings Feed */}
        <section className="px-6 mb-20">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-headline text-2xl text-primary">Discover Voices</h3>
              <button className="text-sm font-label text-secondary flex items-center gap-1 hover:underline">View All <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
            </div>

            <div className="space-y-4">
              {loading ? (
                <p className="p-4 text-on-surface-variant italic">Loading newest adhans from Sanctuary DB...</p>
              ) : filteredAdhans.length === 0 ? (
                <p className="p-4 text-on-surface-variant italic">No adhans match this category.</p>
              ) : (
                filteredAdhans.map((adhan, index) => {
                  const imageSrc = adhan.location.toLowerCase().includes('makkah') || adhan.location.toLowerCase().includes('haram') 
                    ? '/images/makkah.png' 
                    : adhan.location.toLowerCase().includes('nabawi') || adhan.location.toLowerCase().includes('madinah')
                      ? '/images/madinah.png'
                      : '/images/ottoman.png';
                      
                  return (
                  <div key={adhan.id} className="flex items-center p-4 bg-surface-container-lowest rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden mr-4 shadow-md bg-surface-container flex-shrink-0">
                      <img src={imageSrc} alt={adhan.location} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-primary">{adhan.title || 'Untitled Recitation'}</h4>
                      <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-1">
                        <span className="material-symbols-outlined text-[14px]">person</span> {adhan.reciterName}
                        <span className="material-symbols-outlined text-[14px] ml-2">location_on</span> {adhan.location}
                      </p>
                    </div>
                    <div className="text-right mr-6">
                      <p className="text-[10px] font-label text-outline uppercase tracking-wider">Date</p>
                      <p className="text-sm font-bold text-primary">
                        {adhan.createdAt ? new Date(adhan.createdAt).toLocaleDateString() : 'Today'}
                      </p>
                    </div>
                    {/* Send URL via Link state to Player.jsx */}
                    <Link to="/player" state={{ audioUrl: adhan.audioUrl, title: adhan.title, reciterName: adhan.reciterName, location: adhan.location }} className="w-12 flex-shrink-0 h-12 bg-surface-container-low text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      <span className="material-symbols-outlined">play_arrow</span>
                    </Link>
                  </div>
                  );
                })
              )}

            </div>
          </div>
        </section>
      </main>

      <NavBar />
    </div>
  );
}
