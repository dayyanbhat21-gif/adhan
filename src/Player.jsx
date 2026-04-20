import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NavBar from './NavBar';
import ReactPlayer from 'react-player';

export default function Player() {
  const locationState = useLocation().state;
  
  // Default values if opened directly without passing state
  const audioUrl = locationState?.audioUrl || null;
  const title = locationState?.title || "Fajr Adhan";
  const reciterName = locationState?.reciterName || "Shaykh Ali Ahmed Mulla";
  const locationName = locationState?.location || "Al-Masjid an-Nabawi";

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [showVolume, setShowVolume] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    if (audioUrl && locationState) {
      setIsPlaying(false);
    }
  }, [audioUrl, locationState]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Playback failed:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
      audioRef.current.volume = volume;
    }
  }, [isPlaying, volume]);

  const togglePlay = () => {
    if (!audioUrl) return;
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setPlayedSeconds(current);
      if (total) {
        setProgress((current / total) * 100);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  return (
    <div className="bg-background text-on-background font-body min-h-[100dvh] flex flex-col">
      {/* Native Audio Engine */}
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}

      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-gradient-to-b from-[#f4f4f2] to-[#f9f9f7]">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          <Link to="/" className="hover:opacity-80 transition-opacity text-[#154212] dark:text-emerald-500">
            <span className="material-symbols-outlined">keyboard_arrow_down</span>
          </Link>
          <h1 className="font-headline italic tracking-tighter text-2xl text-[#154212] dark:text-emerald-400">
            Digital Sanctuary
          </h1>
          <div className="flex gap-4">
            <button className="hover:opacity-80 transition-opacity text-[#154212] dark:text-emerald-500">
              <span className="material-symbols-outlined">share</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden">
              <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz1A6IoFYMrLEdYEX6RpdWJnHdm-v7LFxIqe_C0uiKV1DSbjhdsKmxzv6_UOw0zKtBecoONAINqy_k3kNyWHUmBmXcNUs5YXscJezLTiUcjOOx1eVejTASOFcVZctt30LLP7fQJmOjHksDo_f3jCvaAj-QUBtrTz03uDejEIJ4pHqG2xZ044je8SMsWSUbW6rD1MDTWYgeAaIl8Vy8Mr6mHmqAsMW3lJXB42SdZr9Gpha5eZaQwSK_LTVox5MqNDQk2CMQJHn0mrw" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 pb-32 bg-pattern overflow-hidden">
        {/* Player Container */}
        <div className="w-full max-w-lg flex flex-col space-y-12">
          {/* Immersive Art Card */}
          <div className="relative group mt-6">
            <div className={`absolute -inset-4 bg-primary/5 blur-3xl rounded-full transition-opacity duration-700 ${isPlaying ? 'opacity-100' : 'opacity-20 group-hover:opacity-100'}`}></div>
            <div className="relative aspect-square w-full rounded-[48px] overflow-hidden shadow-[0_-8px_32px_rgba(26,28,27,0.04)] bg-surface-container-lowest">
              <img alt="Minimalist architectural photography" className={`w-full h-full object-cover transform transition-transform duration-[20s] ease-linear ${isPlaying ? 'scale-110' : 'scale-100'}`} src={(() => {
                if (!audioUrl) return "https://lh3.googleusercontent.com/aida-public/AB6AXuD5tLerWUezHppgLujDCTYhfTMrVmIgzvqz4OeWwZV2mu-tGy8KqvR1-nBCFuwCFumU1ticQl8oUtV3iX-77pW5IIUeTD0G-JZLvJrbHLrzz-ZuxfBVJBemL6YSzUylY9y5_d0Nk5i3YUQFzF4I7pQ-8Oth9o0_r63rE1fDDg5ivJ1Hig4QXp3qf3900ivL3m4uztyij7vI7MS3bLRMBdQ_px0bs_GJ_Xd4ODlV-AeDEQyrmDXguoNcV1YD7ENXp0XWypzEgbAn-Jo";
                if (audioUrl.includes('youtube') || audioUrl.includes('youtu.be')) {
                  try {
                    const u = new URL(audioUrl);
                    const v = u.searchParams.get('v') || u.pathname.split('/').pop();
                    return `https://img.youtube.com/vi/${v}/maxresdefault.jpg`;
                  } catch(e) {
                    return "https://lh3.googleusercontent.com/aida-public/AB6AXuD5tLerWUezHppgLujDCTYhfTMrVmIgzvqz4OeWwZV2mu-tGy8KqvR1-nBCFuwCFumU1ticQl8oUtV3iX-77pW5IIUeTD0G-JZLvJrbHLrzz-ZuxfBVJBemL6YSzUylY9y5_d0Nk5i3YUQFzF4I7pQ-8Oth9o0_r63rE1fDDg5ivJ1Hig4QXp3qf3900ivL3m4uztyij7vI7MS3bLRMBdQ_px0bs_GJ_Xd4ODlV-AeDEQyrmDXguoNcV1YD7ENXp0XWypzEgbAn-Jo";
                  }
                }
                return "https://lh3.googleusercontent.com/aida-public/AB6AXuD5tLerWUezHppgLujDCTYhfTMrVmIgzvqz4OeWwZV2mu-tGy8KqvR1-nBCFuwCFumU1ticQl8oUtV3iX-77pW5IIUeTD0G-JZLvJrbHLrzz-ZuxfBVJBemL6YSzUylY9y5_d0Nk5i3YUQFzF4I7pQ-8Oth9o0_r63rE1fDDg5ivJ1Hig4QXp3qf3900ivL3m4uztyij7vI7MS3bLRMBdQ_px0bs_GJ_Xd4ODlV-AeDEQyrmDXguoNcV1YD7ENXp0XWypzEgbAn-Jo";
              })()} onError={(e) => { e.target.src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5tLerWUezHppgLujDCTYhfTMrVmIgzvqz4OeWwZV2mu-tGy8KqvR1-nBCFuwCFumU1ticQl8oUtV3iX-77pW5IIUeTD0G-JZLvJrbHLrzz-ZuxfBVJBemL6YSzUylY9y5_d0Nk5i3YUQFzF4I7pQ-8Oth9o0_r63rE1fDDg5ivJ1Hig4QXp3qf3900ivL3m4uztyij7vI7MS3bLRMBdQ_px0bs_GJ_Xd4ODlV-AeDEQyrmDXguoNcV1YD7ENXp0XWypzEgbAn-Jo" }} />
              {/* Overlay Badge */}
              <div className="absolute top-6 right-6 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                <span className="text-[10px] uppercase tracking-[0.1rem] font-bold text-white uppercase">{(audioUrl && (audioUrl.includes('youtube') || audioUrl.includes('youtu.be'))) ? 'YT Stream' : 'Live from Madinah'}</span>
              </div>
            </div>
          </div>

          {/* Mu'adhin Details */}
          <div className="text-center space-y-2">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tight leading-tight">
              {title}
            </h2>
            <p className="text-lg font-medium text-secondary italic">
              {reciterName}
            </p>
            <div className="flex justify-center items-center gap-2 pt-2">
              <span className="material-symbols-outlined text-outline text-sm">location_on</span>
              <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">{locationName}</span>
            </div>
          </div>

          {/* Controls Section */}
          <div className="space-y-8">
            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="relative w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-primary-container rounded-full" style={{ width: `${progress}%` }}></div>
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-primary rounded-full shadow-lg" style={{ left: `calc(${progress}% - 8px)` }}></div>
              </div>
              <div className="flex justify-between text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">
                <span>{playedSeconds ? Math.floor(playedSeconds / 60) + ':' + ('0' + Math.floor(playedSeconds % 60)).slice(-2) : '0:00'}</span>
                <span>{duration ? Math.floor(duration / 60) + ':' + ('0' + Math.floor(duration % 60)).slice(-2) : '0:00'}</span>
              </div>
            </div>

            {/* Playback Buttons */}
            <div className="flex items-center justify-between px-4">
              <button className="text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">shuffle</span>
              </button>
              <div className="flex items-center gap-8">
                <button className="text-primary hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>skip_previous</span>
                </button>
                <button onClick={togglePlay} className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>{isPlaying ? 'pause' : 'play_arrow'}</span>
                </button>
                <button className="text-primary hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>skip_next</span>
                </button>
              </div>
              <button className="text-secondary hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
            {!audioUrl && (
               <p className="text-center text-xs text-error font-medium mt-4">No audio file selected. Go to Home and select an Adhan.</p>
            )}
          </div>

          {/* Extra Actions */}
          <div className="flex justify-center gap-8 md:gap-12 pt-4">
            <button className="flex flex-col items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low border border-outline-variant/20 shadow-sm">
                <span className="material-symbols-outlined">timer</span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-tighter">Sleep Timer</span>
            </button>
            <Link to="/learning" className="flex flex-col items-center gap-2 hover:text-primary transition-colors hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-secondary to-secondary-container text-on-secondary-container shadow-md border border-secondary/20">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-tighter text-secondary">Learn Maqam</span>
            </Link>
            <div className="relative flex flex-col items-center">
              {showVolume && (
                <div className="absolute bottom-full mb-4 bg-surface p-4 rounded-2xl shadow-xl border border-outline-variant/20 flex flex-col items-center gap-2">
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.01" 
                    value={volume} 
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-24 h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <span className="text-[10px] font-bold text-on-surface-variant">{Math.round(volume * 100)}%</span>
                </div>
              )}
              <button onClick={() => setShowVolume(!showVolume)} className={`flex flex-col items-center gap-2 transition-colors ${showVolume ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low border border-outline-variant/20 shadow-sm">
                  <span className="material-symbols-outlined">{volume === 0 ? 'volume_off' : 'volume_up'}</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-tighter">Volume</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      <NavBar />
    </div>
  );
}
