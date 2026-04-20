import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from './NavBar';
import { auth, googleProvider } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    
    if (document.documentElement.classList.contains('dark') || window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
    
    return () => unsubscribe();
  }, []);

  const setDarkTheme = (dark) => {
    if (dark) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  };

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Sign-in error:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign-out error:", error);
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-[100dvh]">
      {/* TopAppBar Component */}
      <header className="w-full top-0 sticky z-40 bg-gradient-to-b from-[#f4f4f2] to-[#f9f9f7] flex justify-between items-center px-6 py-4 w-full">
        <div className="flex items-center gap-4">
          <button className="hover:opacity-80 transition-opacity text-[#154212] dark:text-emerald-500">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="text-2xl font-serif text-[#154212] dark:text-emerald-400 tracking-tighter font-noto-serif italic tracking-tight">Digital Sanctuary</h1>
        </div>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border-2 border-primary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-outline-variant">person</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-8 pb-32">
        {/* Profile Header Section */}
        <section className="flex flex-col md:flex-row items-center md:items-end gap-8 mb-16">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-sm flex items-center justify-center bg-surface-container-highest">
              {user?.photoURL ? (
                <img alt="User Avatar" className="w-full h-full object-cover" src={user.photoURL} />
              ) : (
                <span className="material-symbols-outlined text-6xl text-outline-variant">person</span>
              )}
            </div>
            {user && (
              <div className="absolute -bottom-2 -right-2 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-sm">
                Member
              </div>
            )}
          </div>
          <div className="text-center md:text-left flex-1">
            {user ? (
              <>
                <span className="font-label text-[10px] uppercase tracking-[0.15rem] text-on-surface-variant opacity-60">Welcome Back</span>
                <h2 className="font-headline text-5xl font-bold text-primary tracking-tight mt-1">{user.displayName || 'Anonymous'}</h2>
                <p className="text-on-surface-variant font-medium mt-2">{user.email}</p>
              </>
            ) : (
              <>
                <span className="font-label text-[10px] uppercase tracking-[0.15rem] text-on-surface-variant opacity-60">Join the Sanctuary</span>
                <h2 className="font-headline text-5xl font-bold text-primary tracking-tight mt-1">Guest User</h2>
                <button onClick={handleSignIn} className="mt-4 px-6 py-2 bg-primary text-white rounded-full font-bold shadow-lg hover:opacity-80 transition-opacity">
                  Sign in with Google
                </button>
              </>
            )}
          </div>

          {/* Stats Bento */}
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
            <div className="bg-surface-container-lowest p-6 rounded-[2rem] flex flex-col items-center justify-center min-w-[120px]">
              <span className="font-headline text-3xl font-bold text-primary">12</span>
              <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant mt-1">Uploads</span>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-[2rem] flex flex-col items-center justify-center min-w-[120px]">
              <span className="font-headline text-3xl font-bold text-secondary">48</span>
              <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant mt-1">Favorites</span>
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* My Uploads & Saved (Large Column) */}
          <div className="lg:col-span-8 space-y-12">
            {/* My Uploads Asymmetric List */}
            <div>
              <div className="flex justify-between items-end mb-6">
                <h3 className="font-headline text-3xl italic text-primary">My Uploads</h3>
                <button className="text-secondary font-semibold text-sm hover:underline transition-all">View All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Upload Card 1 */}
                <div className="group bg-surface-container-low rounded-[2.5rem] p-6 hover:bg-surface-container-lowest transition-all duration-300">
                  <div className="flex justify-between items-start mb-12">
                    <div className="bg-primary text-white p-3 rounded-full group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
                    </div>
                    <span className="text-xs font-label text-on-surface-variant opacity-50">OCT 24, 2023</span>
                  </div>
                  <h4 className="font-headline text-xl font-bold mb-1">Fajr Adhan</h4>
                  <p className="text-sm text-on-surface-variant">Blue Mosque style • 4:12</p>
                </div>
                {/* Upload Card 2 */}
                <div className="group bg-surface-container-low rounded-[2.5rem] p-6 hover:bg-surface-container-lowest transition-all duration-300 md:translate-y-8">
                  <div className="flex justify-between items-start mb-12">
                    <div className="bg-secondary text-white p-3 rounded-full group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
                    </div>
                    <span className="text-xs font-label text-on-surface-variant opacity-50">SEP 12, 2023</span>
                  </div>
                  <h4 className="font-headline text-xl font-bold mb-1">Maghrib Call</h4>
                  <p className="text-sm text-on-surface-variant">Medina melodic • 3:45</p>
                </div>
              </div>
            </div>

            {/* Saved Adhans Vertical Flow */}
            <div className="pt-12">
              <h3 className="font-headline text-3xl italic text-primary mb-6">Saved Adhans</h3>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-surface-container-lowest rounded-2xl hover:shadow-sm transition-shadow">
                  <div className="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center text-on-secondary-fixed mr-4">
                    <span className="material-symbols-outlined">play_arrow</span>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-on-surface">Evening Adhan - Al-Haram</h5>
                    <p className="text-xs text-on-surface-variant">Sheikh Abdul Rahman Al-Sudais</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </div>
                <div className="flex items-center p-4 bg-surface-container-lowest rounded-2xl hover:shadow-sm transition-shadow">
                  <div className="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center text-on-secondary-fixed mr-4">
                    <span className="material-symbols-outlined">play_arrow</span>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-on-surface">Dawn Call - Selimiye Mosque</h5>
                    <p className="text-xs text-on-surface-variant">Classic Ottoman Tradition</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </div>
              </div>
            </div>
          </div>

          {/* Settings Sidebar (Small Column) */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-surface-container-high rounded-[3rem] p-8">
              <h3 className="font-headline text-2xl font-bold text-primary mb-8">App Settings</h3>
              <div className="space-y-8">
                {/* Notifications */}
                <div>
                  <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant mb-4 opacity-70">Notifications</p>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm font-medium">Prayer Time Alerts</span>
                    <div className="w-10 h-5 bg-primary rounded-full relative">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm font-medium">Community Updates</span>
                    <div className="w-10 h-5 bg-outline-variant/30 rounded-full relative">
                      <div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5"></div>
                    </div>
                  </div>
                </div>

                {/* Theme */}
                <div>
                  <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant mb-4 opacity-70">Visual Appearance</p>
                  <div className="flex gap-2">
                    <button onClick={() => setDarkTheme(false)} className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors ${!isDark ? 'bg-surface-container-lowest border-2 border-primary text-primary' : 'bg-surface-container-highest text-on-surface-variant opacity-60'}`}>
                      <span className="material-symbols-outlined text-sm">light_mode</span> Light
                    </button>
                    <button onClick={() => setDarkTheme(true)} className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors ${isDark ? 'bg-surface-container-lowest border-2 border-primary text-primary' : 'bg-surface-container-highest text-on-surface-variant opacity-60'}`}>
                      <span className="material-symbols-outlined text-sm">dark_mode</span> Dark
                    </button>
                  </div>
                </div>

                {/* Subscription */}
                <div className="pt-4">
                  <div className="bg-gradient-to-br from-primary to-primary-container p-6 rounded-3xl text-white">
                    <h4 className="font-headline text-lg italic mb-1">Premium Sanctuary</h4>
                    <p className="text-[11px] opacity-80 mb-4 leading-relaxed">Access worldwide high-fidelity recordings and custom notification tones.</p>
                    <button className="w-full bg-secondary-fixed text-on-secondary-fixed py-3 rounded-2xl font-bold text-xs tracking-wider uppercase">Manage Plan</button>
                  </div>
                </div>

                {/* Logout */}
                {user && (
                  <div className="pt-4">
                    <button onClick={handleSignOut} className="w-full py-4 rounded-2xl text-error font-bold text-sm flex items-center justify-center gap-2 hover:bg-error/5 transition-colors">
                      <span className="material-symbols-outlined">logout</span> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Subtle Decorative Pattern */}
            <div className="h-40 w-full opacity-10 flex items-center justify-center pointer-events-none">
              <svg className="h-full w-full stroke-primary fill-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" strokeDasharray="1 10"></circle>
                <circle cx="50" cy="50" r="35" strokeDasharray="5 5"></circle>
                <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M18 82 L82 18" strokeWidth="0.5"></path>
              </svg>
            </div>
          </aside>
        </div>
      </main>
      <NavBar />
    </div>
  );
}
