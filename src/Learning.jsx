import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from './NavBar';
import { listAdhans, createAdhan } from '@firebasegen/default-connector';

export default function Learning() {
  const [maqams, setMaqams] = useState({});
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedError, setSeedError] = useState(null);

  const fetchAdhans = async () => {
    setLoading(true);
    
    const fallbackData = [
      {
        title: "Friday Fajr Adhan",
        reciterName: "Sheikh Ali Ahmed Mulla",
        location: "Masjid al-Haram, Makkah",
        audioUrl: "/sounds/mulla_fajr.mp3",
        fileName: "mulla_fajr.mp3",
        contentType: "audio/mp3",
        maqam: "Hijaz"
      },
      {
        title: "Maghrib Adhan",
        reciterName: "Muhammad Marwan",
        location: "Masjid Nabawi",
        audioUrl: "/sounds/nabawi_maghrib.mp3",
        fileName: "nabawi_maghrib.mp3",
        contentType: "audio/mp3",
        maqam: "Bayati"
      },
      {
        title: "Fajr Adhan",
        reciterName: "Mishary Rashid Alafasy",
        location: "Kuwait",
        audioUrl: "/sounds/mishary_fajr.mp3",
        fileName: "mishary_fajr.mp3",
        contentType: "audio/mp3",
        maqam: "Hijaz"
      },
      {
        title: "Beautiful Adhan",
        reciterName: "Mufti Menk",
        location: "Zimbabwe",
        audioUrl: "/sounds/mufti_menk.mp3",
        fileName: "mufti_menk.mp3",
        contentType: "audio/mp3",
        maqam: "Bayati"
      },
      {
        title: "Adhan from Al-Aqsa",
        reciterName: "Unknown Muezzin",
        location: "Masjid Al-Aqsa",
        audioUrl: "/sounds/aqsa.mp3",
        fileName: "aqsa.mp3",
        contentType: "audio/mp3",
        maqam: "Nahawand"
      },
      {
        title: "Emotional Adhan",
        reciterName: "Mohamed Tarek",
        location: "Egypt",
        audioUrl: "/sounds/mohamed_tarek.mp3",
        fileName: "mohamed_tarek.mp3",
        contentType: "audio/mp3",
        maqam: "Kurd"
      },
      {
        title: "Heart Soothing Adhan",
        reciterName: "Sheikh Mohammed Al Ghazali",
        location: "Unknown",
        audioUrl: "/sounds/al_ghazali.mp3",
        fileName: "al_ghazali.mp3",
        contentType: "audio/mp3",
        maqam: "Saba"
      },
      {
        title: "Emotional Adhan",
        reciterName: "Unknown Muezzin",
        location: "Unknown",
        audioUrl: "/sounds/emotional_unknown.mp3",
        fileName: "emotional_unknown.mp3",
        contentType: "audio/mp3",
        maqam: "Saba"
      },
      {
        title: "The Call to Prayer",
        reciterName: "Omar Hisham Al Arabi",
        location: "Egypt",
        audioUrl: "/sounds/omar_hisham.mp3",
        fileName: "omar_hisham.mp3",
        contentType: "audio/mp3",
        maqam: "Nahawand"
      },
      {
        title: "Beautiful Adhan",
        reciterName: "Unknown Muezzin",
        location: "Unknown",
        audioUrl: "/sounds/beautiful_unknown.mp3",
        fileName: "beautiful_unknown.mp3",
        contentType: "audio/mp3",
        maqam: "Bayati"
      }
    ];

    try {
      // Force use of local fallback data since database contains old noisy YouTube links
      const downloadedAdhans = fallbackData;
      setSeedError("Using local audio files.");
      
      // Group by maqam
      const grouped = {};
      let hasAnyMaqam = false;
      for(const adhan of downloadedAdhans) {
        if(!adhan.maqam) continue;
        hasAnyMaqam = true;
        if(!grouped[adhan.maqam]) {
          grouped[adhan.maqam] = [];
        }
        grouped[adhan.maqam].push(adhan);
      }
      
      setMaqams(grouped);

      if (downloadedAdhans.length > 0 && !hasAnyMaqam) {
        setSeedError(`Loaded ${downloadedAdhans.length} adhans but none had a 'maqam'. Is the schema deployed? First item: ${JSON.stringify(downloadedAdhans[0])}`);
      }
    } catch (e) {
      console.error("Failed to fetch adhans: ", e);
      setSeedError(`Fetch error: ${e.message}. Using offline fallback data.`);
      
      // Fallback on error
      const grouped = {};
      for(const adhan of fallbackData) {
        if(!grouped[adhan.maqam]) grouped[adhan.maqam] = [];
        grouped[adhan.maqam].push(adhan);
      }
      setMaqams(grouped);
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdhans();
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedError(null);
    let errorLog = [];
    try {
      const dummyData = [
        {
          title: "Morning Adhan",
          reciterName: "Yusuf Ayhan",
          location: "Blue Mosque, Istanbul",
          audioUrl: "https://youtu.be/OodG69EppXU",
          fileName: "morning_adhan.mp3",
          contentType: "audio/mp3",
          maqam: "Saba"
        },
        {
          title: "Sheikh Ali Ahmed Mulla",
          reciterName: "Sheikh Ali Ahmed Mulla",
          location: "Masjid al-Haram, Makkah",
          audioUrl: "https://raw.githubusercontent.com/abodehq/Athan-MP3/master/Sounds/Athan%20Makkah.mp3",
          fileName: "makkah_adhan.mp3",
          contentType: "audio/mp3",
          maqam: "Hijaz"
        },
        {
          title: "Fajr Adhan Madinah",
          reciterName: "Sheikh Essam Bukhari",
          location: "Al-Masjid an-Nabawi",
          audioUrl: "https://raw.githubusercontent.com/abodehq/Athan-MP3/master/Sounds/Athan%20Madina.mp3",
          fileName: "madinah_adhan.mp3",
          contentType: "audio/mp3",
          maqam: "Bayati"
        }
      ];

      for (const adhan of dummyData) {
        let res = await createAdhan(adhan);
        if (res.errors) {
            errorLog.push(JSON.stringify(res.errors));
        }
      }
      
      if(errorLog.length > 0) {
        setSeedError(errorLog.join(' || '));
      } else {
        // Refresh the list after seeding
        await fetchAdhans();
      }
    } catch (e) {
      console.error("Failed to seed database:", e);
      setSeedError(e.message || String(e));
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen pb-32 geometric-bg">
      {/* TopAppBar */}
      <header className="flex items-center justify-between px-6 py-4 w-full sticky top-0 z-50 bg-[#f9f9f7] dark:bg-zinc-950 shadow-[0_8px_32px_0_rgba(26,28,27,0.04)]">
        <div className="flex items-center gap-4">
          <button className="flex items-center justify-center p-2 rounded-full hover:bg-[#f4f4f2] dark:hover:bg-zinc-900 transition-colors duration-300 ease-in-out opacity-90 active:scale-95">
            <span className="material-symbols-outlined text-[#154212] dark:text-emerald-500">menu</span>
          </button>
          <h1 className="font-headline text-[#154212] dark:text-emerald-500 text-xl font-black tracking-tight">Digital Sanctuary</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc6X6Lr-9Pqif72KCNCEdXGCmQN2ZRDzXt9enR_nF-0B5oO_XvJBeYrnsRtCZcHBL1VjNHN-zf9Sg9dt8Yu77GHg5-btP_ZDlMuMFyK6Q6TGgp9fKdXwt6a_gZLggion1hUNiBKESMbJh7ZG9ip7aDVfZPwW1Sm5pKiPuDgZj6mq62iFUigOMswsEidmcjfLOxnLzzinX-qFuOK0IaOQOXGFdLqm2qjINVTPWR2zuH-5UmFa5PEbdObt_oaZm69fWps8m9CiOZobk"/>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-8">
        {/* Hero Search Section (Asymmetric Editorial Style) */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <p className="font-label text-[11px] font-medium tracking-[0.15rem] uppercase text-outline mb-3">Explore Voices</p>
            <h2 className="font-headline text-5xl md:text-7xl font-black text-primary leading-tight mb-8">Master the Call to Prayer</h2>
            <div className="relative max-w-xl group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="w-full bg-surface-container-highest border-0 border-b-2 border-outline/20 focus:border-primary focus:ring-0 rounded-t-xl px-12 py-4 font-body text-on-surface transition-all" placeholder="Search by Mu'adhin or Maqam..." type="text"/>
            </div>
          </div>
          <div className="md:col-span-5 hidden md:block">
            <div className="aspect-[4/3] rounded-[40px] overflow-hidden rotate-2 shadow-2xl relative">
              <img alt="Islamic Architecture" className="object-cover w-full h-full scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLs5xoEj9sbpYdEviZtsrh397muwub_DLBP2SzHWBTLUuORcko9xfJKKcmuWdr8PVHoVY7ommjis3mu9rcdj9_gR7i0cjCJbx2r-tqaVevJEgurFkJxE9eSBt2xFqkRz41IjFzNWJ1rRJQHOwf3PMkXoE7kxC9zauBvfVBysPZHexS1zZrlH9D6M8vwiN589AoqlZMz4nELbUoN9zxVZ2UcAi26E8yJRfWUnPZiBrQ76XS7LxlsNy-dfEIiEjqBr3r5W_p4U11QjQ"/>
              <div className="absolute inset-0 bg-primary/20 backdrop-overlay"></div>
            </div>
          </div>
        </section>

        {/* Categories (Sheet Layering Approach) */}
        <section className="mb-12 overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            <button className="px-8 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold shadow-lg">All Maqamat</button>
            <button className="px-8 py-3 rounded-full bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container font-label text-sm font-semibold transition-all">Beginner Focus</button>
            <button className="px-8 py-3 rounded-full bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container font-label text-sm font-semibold transition-all">Advanced Mastery</button>
            <button className="px-8 py-3 rounded-full bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container font-label text-sm font-semibold transition-all">Makkah Style</button>
            <button className="px-8 py-3 rounded-full bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container font-label text-sm font-semibold transition-all">Madinah Style</button>
          </div>
        </section>

        {/* Content Grid (Bento Grid Inspired) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full">
              <p className="text-center text-sm font-bold text-outline animate-pulse py-8">Loading Maqams...</p>
            </div>
          ) : Object.keys(maqams).length > 0 ? (
            Object.keys(maqams).map((maqam, index) => {
              const adhansCount = maqams[maqam].length;
              const isFirst = index === 0;

              if (isFirst) {
                return (
                  <Link to={`/learning/${maqam.toLowerCase()}`} state={{ adhans: maqams[maqam], maqamName: maqam }} key={maqam} className="lg:col-span-2 relative group bg-secondary-container rounded-[48px] p-8 overflow-hidden shadow-sm flex flex-col justify-between min-h-[400px] cursor-pointer block">
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <span className="bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest mb-4 inline-block">Recommended</span>
                          <h3 className="font-headline text-4xl text-primary font-bold">Maqam {maqam}</h3>
                          <p className="text-on-secondary-container font-medium">{adhansCount} Recording{adhansCount > 1 ? 's' : ''} available</p>
                        </div>
                        <div className="text-right">
                          <p className="font-headline text-3xl font-black text-primary">0%</p>
                          <p className="font-label text-[10px] uppercase text-on-secondary-container font-bold">Mastery Level</p>
                        </div>
                      </div>
                      <div className="mt-auto">
                        <div className="w-full bg-on-secondary/30 h-2 rounded-full mb-8 overflow-hidden">
                          <div className="bg-primary h-full rounded-full" style={{ width: '0%' }}></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                              <div className="w-8 h-8 rounded-full border-2 border-secondary-container bg-surface flex items-center justify-center overflow-hidden">
                                <img alt="Learner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9BSzRaH6JaC30eeI0pvsb7cILs8qhqi3TuI-6uedHI-f9C5B_n-ZG_TzTaVmeoINQUb8iKW49-2DAO2eFjuYiloanQmK162_jafIfXJjdh8ugEUNJZGsfYeG9bKHxmfisEZJUHLWxhvqZuaS4nTMGzp_WvF8iwxukDSkkqkg3MZVR9KRQK91A3g9DrW51FzHneeruf1d6puGv9Zc6RZytGrebOqosksBubheWgBHOxThJVRyDkJEmH0bSNbHHujTXqp_tBPzo4ro"/>
                              </div>
                              <div className="w-8 h-8 rounded-full border-2 border-secondary-container bg-primary flex items-center justify-center text-white text-[10px] font-bold">+2k</div>
                            </div>
                            <span className="text-xs text-on-secondary-container font-medium">Learners today</span>
                          </div>
                          <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-sm shadow-xl flex items-center gap-2 group-hover:scale-105 transition-transform pointer-events-none">
                            Resume Practice <span className="material-symbols-outlined text-sm">play_arrow</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    {/* Decorative Pattern */}
                    <div className="absolute bottom-[-10%] right-[-5%] w-64 h-64 opacity-10 pointer-events-none">
                      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-0.9C87,14.6,81.4,29.1,73.1,42.1C64.8,55.1,53.8,66.6,40.4,73.5C27,80.4,13.5,82.8,-0.2,83.1C-13.9,83.4,-27.7,81.6,-40.7,75.1C-53.7,68.7,-65.8,57.6,-73.9,44.4C-82,31.2,-86,15.6,-85.7,0.2C-85.4,-15.2,-80.7,-30.5,-72.1,-43.3C-63.5,-56.1,-50.9,-66.4,-37.2,-73.9C-23.5,-81.4,-8.6,-86.1,3.4,-92C15.4,-97.9,30.7,-83.5,44.7,-76.4Z" fill="currentColor" transform="translate(100 100)"></path>
                      </svg>
                    </div>
                  </Link>
                );
              } else {
                return (
                  <Link to={`/learning/${maqam.toLowerCase()}`} state={{ adhans: maqams[maqam], maqamName: maqam }} key={maqam} className="bg-surface-container-lowest rounded-[32px] p-6 flex flex-col border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow cursor-pointer block group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-surface-container-low rounded-2xl flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-3xl">music_note</span>
                      </div>
                      <span className="font-label text-[10px] px-2 py-1 bg-surface-container-highest rounded text-on-surface-variant font-bold">AVAILABLE</span>
                    </div>
                    <h4 className="font-headline text-xl font-bold text-primary mb-1">Maqam {maqam}</h4>
                    <p className="text-on-surface-variant text-sm mb-4">{adhansCount} Recording{adhansCount > 1 ? 's' : ''}</p>
                    <div className="flex items-center gap-2 mb-6">
                      <span className="material-symbols-outlined text-secondary text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-secondary text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-outline-variant text-sm">star</span>
                    </div>
                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-outline">Progress</span>
                        <span className="text-xs font-bold text-primary">0%</span>
                      </div>
                      <div className="w-full bg-surface-container h-1.5 rounded-full mb-6">
                        <div className="bg-primary h-full rounded-full" style={{width: '0%'}}></div>
                      </div>
                      <button className="w-full py-3 rounded-2xl bg-surface-container-low text-primary font-bold text-sm group-hover:bg-primary group-hover:text-on-primary transition-all pointer-events-none">
                        Start Learning
                      </button>
                    </div>
                  </Link>
                );
              }
            })
          ) : (
            <div className="col-span-full text-center py-8">
              {seedError && <p className="text-red-500 text-xs mb-2 p-2 bg-red-100 rounded">{seedError}</p>}
              <p className="text-sm font-bold text-outline mb-4">No Maqams found. Please seed the database.</p>
              <button onClick={handleSeed} disabled={seeding} className="px-6 py-2 bg-primary text-on-primary rounded-full font-bold shadow hover:bg-primary/90 transition-all disabled:opacity-50">
                {seeding ? "Seeding..." : "Seed Database"}
              </button>
            </div>
          )}
        </div>
      </main>

      <NavBar />
    </div>
  );
}
