import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import NavBar from './NavBar';
import ReactPlayer from 'react-player';

const normalizeArabic = (str) => {
  return str
    .replace(/[\u064B-\u065F]/g, '') // strip diacritics
    .replace(/[أإآ]/g, 'ا') // normalize alef
    .replace(/ة/g, 'ه'); // normalize taa marbuta
};

const adhanLines = [
  { targetMaddSeconds: 3.5, arabic: "اللَّهُ أَكْبَرُ", transliteration: "Allahu Akbar", translation: "God is the greatest" },
  { targetMaddSeconds: 3.5, arabic: "اللَّهُ أَكْبَرُ", transliteration: "Allahu Akbar", translation: "God is the greatest" },
  { targetMaddSeconds: 4.0, arabic: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ", transliteration: "Ash-hadu an la ilaha illallah", translation: "I bear witness that there is no deity but God" },
  { targetMaddSeconds: 4.0, arabic: "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ", transliteration: "Ash-hadu anna Muhammadan rasulullah", translation: "I bear witness that Muhammad is the messenger of God" },
  { targetMaddSeconds: 4.5, arabic: "حَيَّ عَلَى الصَّلَاةِ", transliteration: "Hayya 'alas-salah", translation: "Come to prayer" },
  { targetMaddSeconds: 5.0, arabic: "حَيَّ عَلَى الْفَلَاحِ", transliteration: "Hayya 'alal-falah", translation: "Come to success" },
  { targetMaddSeconds: 3.5, arabic: "اللَّهُ أَكْبَرُ", transliteration: "Allahu Akbar", translation: "God is the greatest" },
  { targetMaddSeconds: 3.5, arabic: "اللَّهُ أَكْبَرُ", transliteration: "Allahu Akbar", translation: "God is the greatest" },
  { targetMaddSeconds: 4.0, arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ", transliteration: "La ilaha illallah", translation: "There is no deity but God" }
];

export const audioTimings = {
  "al_ghazali.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "aqsa.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "beautiful_unknown.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "emotional_unknown.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "mishary_fajr.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "mohamed_tarek.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "mufti_menk.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "mulla_fajr.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "nabawi_maghrib.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40],
  "omar_hisham.mp3": [0, 5, 10, 15, 20, 25, 30, 35, 40]
};

const getApproximateStartTime = (index, audioUrl) => {
  if (audioUrl) {
    const filename = audioUrl.split('/').pop();
    if (audioTimings[filename] && audioTimings[filename][index] !== undefined) {
      return audioTimings[filename][index];
    }
  }
  
  // Fallback to the old approximation if exact timings aren't available
  let time = 0;
  for (let i = 0; i < index; i++) {
     time += adhanLines[i].targetMaddSeconds + 2;
  }
  return time;
};

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    this.setState({ info });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: 'red', background: 'white', zIndex: 9999, position: 'relative' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>App Crashed!</h1>
          <pre style={{ whiteSpace: 'pre-wrap', marginTop: 20 }}>{this.state.error && this.state.error.toString()}</pre>
          <pre style={{ whiteSpace: 'pre-wrap', marginTop: 10, fontSize: '12px' }}>{this.state.info && this.state.info.componentStack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function Tutor() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { title = "Adhan Al-Fajr", reciterName = "Sheikh Mustafa Ismail", maqam = "RAST", audioUrl = "" } = state;

  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const currentLine = adhanLines[currentLineIndex];
  const hasNextLine = currentLineIndex < adhanLines.length - 1;
  const nextLine = hasNextLine ? adhanLines[currentLineIndex + 1] : null;

  const [lang, setLang] = useState('arabic');
  const [isRecording, setIsRecording] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [scores, setScores] = useState({ accuracy: '--', rhythm: '--' });
  const [playing, setPlaying] = useState(false);
  const [lastTranscript, setLastTranscript] = useState("");
  const [interimDisplay, setInterimDisplay] = useState("");
  const [isMatchSuccess, setIsMatchSuccess] = useState(true);
  const [failureReason, setFailureReason] = useState("");
  const [showLangCheckpoint, setShowLangCheckpoint] = useState(false);
  const [playWhileRecording, setPlayWhileRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationFrameRef = useRef(null);
  const amplitudeDataRef = useRef([]);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");
  const interimDisplayRef = useRef("");
  const stretchAppendRef = useRef("");

  const resetPracticeState = () => {
    setAnalyzed(false);
    setScores({ accuracy: '--', rhythm: '--' });
    setLastTranscript("");
    setInterimDisplay("");
    interimDisplayRef.current = "";
    stretchAppendRef.current = "";
    setIsMatchSuccess(true);
    setFailureReason("");
    setShowLangCheckpoint(false);
    if (audioRef.current) {
        audioRef.current.pause();
    }
    setPlaying(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.play().catch(e => {
          console.error("Playback failed:", e);
          setPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [playing]);

  // Keep audio strictly synced with the current line
  useEffect(() => {
    if (audioRef.current) {
      try {
        audioRef.current.currentTime = getApproximateStartTime(currentLineIndex, audioUrl);
      } catch (e) {
        console.warn("Audio sync error:", e);
      }
    }
  }, [currentLineIndex]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      if (recognitionRef.current) {
         try { recognitionRef.current.stop(); } catch(e){}
      }
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = lang === 'arabic' ? 'ar-SA' : 'en-US';
      
      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
             finalTranscript += event.results[i][0].transcript + ' ';
          } else {
             interimTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          transcriptRef.current += finalTranscript;
          stretchAppendRef.current = ""; // reset stretch after word
        }
        const currentDisplay = transcriptRef.current + interimTranscript;
        interimDisplayRef.current = currentDisplay;
        setInterimDisplay(currentDisplay);
      };
      recognitionRef.current = recognition;
    }
  }, [lang, currentLine]);

  const toggleLang = (l) => setLang(l);

  const trackVolume = () => {
    if (!analyserRef.current) return;
    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyserRef.current.getByteFrequencyData(dataArray);
    let sum = 0;
    for (let i = 0; i < bufferLength; i++) {
      sum += dataArray[i];
    }
    let average = sum / bufferLength;
    amplitudeDataRef.current.push({ time: performance.now(), amplitude: average });
    
    // Vocal Stretch Effect (Visual only)
    if (average > 25 && interimDisplayRef.current) {
        if (Math.random() > 0.85) { 
            const lastChar = interimDisplayRef.current.slice(-1);
            if (lastChar && lastChar.trim() !== '') {
               stretchAppendRef.current += lastChar;
               setInterimDisplay(interimDisplayRef.current + stretchAppendRef.current);
            }
        }
    } else if (average < 10) {
        stretchAppendRef.current = "";
    }

    animationFrameRef.current = requestAnimationFrame(trackVolume);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = audioCtx;
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);
      amplitudeDataRef.current = [];
      transcriptRef.current = "";
      interimDisplayRef.current = "";
      stretchAppendRef.current = "";
      setInterimDisplay("");

      if (recognitionRef.current) {
        try { recognitionRef.current.start(); } catch(e){}
      }
      
      mediaRecorderRef.current.onstart = () => {
        trackVolume();
      };

      mediaRecorderRef.current.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        cancelAnimationFrame(animationFrameRef.current);
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }

        if (recognitionRef.current) {
          try { recognitionRef.current.stop(); } catch(e){}
        }

        const amplitudes = amplitudeDataRef.current;
        const threshold = 15;
        let firstSoundTime = null;
        let lastSoundTime = null;
        
        for (let i = 0; i < amplitudes.length; i++) {
          if (amplitudes[i].amplitude > threshold) {
            if (firstSoundTime === null) firstSoundTime = amplitudes[i].time;
            lastSoundTime = amplitudes[i].time;
          }
        }
        
        const measuredSeconds = (firstSoundTime !== null && lastSoundTime !== null) 
          ? (lastSoundTime - firstSoundTime) / 1000 
          : 0;

        const target = currentLine.targetMaddSeconds;
        
        let rhythmScore = 0;
        let lengthDiffRhythm = Math.abs(measuredSeconds - target);
        let errorRatio = lengthDiffRhythm / target;
        rhythmScore = Math.floor(Math.max(15, 100 - (errorRatio * 100)));
        rhythmScore = Math.min(99, rhythmScore);
        
        let accuracyScore = 85;
        let isSuccess = true;
        let reason = "";
        let finalTrans = transcriptRef.current ? transcriptRef.current.trim() : "";
        
        if (finalTrans) {
           const targetWords = normalizeArabic(currentLine.arabic).split(' ');
           const recognizedWords = normalizeArabic(finalTrans).split(' ');
           
           let matches = 0;
           targetWords.forEach(tw => {
             if (recognizedWords.some(rw => rw.includes(tw) || tw.includes(rw))) matches++;
           });
           
           let matchRate = matches / targetWords.length;
           // Strictness: penalize if they say completely different lines
           if (recognizedWords.length > targetWords.length + 2) {
               matchRate -= 0.3;
           }
           accuracyScore = Math.floor(Math.max(15, matchRate * 100));
           if (matchRate < 0.75) {
             isSuccess = false;
             reason = "Wrong Line! Please say the exact target words.";
           }
        } else {
           let lengthDiff = Math.abs(measuredSeconds - target);
           accuracyScore = Math.floor(Math.max(15, 100 - (lengthDiff * 20)));
           if (accuracyScore < 50) {
             isSuccess = false;
             reason = "Audio unclear or too short. Try again.";
           }
        }
        
        if (isSuccess && rhythmScore < 60) {
            isSuccess = false;
            reason = "Wrong Rhythm! Your speed was too fast or too slow.";
        } else if (!isSuccess && rhythmScore < 60 && reason.includes("Line")) {
            reason = "Wrong Line & Rhythm! Check both text and timing.";
        }

        setTimeout(() => {
          setScores({ 
            accuracy: accuracyScore, 
            rhythm: rhythmScore,
            measuredMadd: measuredSeconds,
            targetMadd: target
          });
          setLastTranscript(finalTrans);
          setIsMatchSuccess(isSuccess);
          setFailureReason(reason);
          setAnalyzed(true);
        }, 800);
      };
      
      setIsRecording(true);
      setAnalyzed(false);
      setScores({ accuracy: '--', rhythm: '--' });
      setLastTranscript("");
      setIsMatchSuccess(true);
      mediaRecorderRef.current.start();
    } catch (err) {
      console.error("Microphone error", err);
      alert("Microphone access is required to use the Tutor.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
      if (playing) setPlaying(false);
    } else {
      if (playWhileRecording) {
         setPlaying(true);
      }
      startRecording();
    }
  };

  const togglePlay = () => setPlaying(!playing);

  const forceNextLine = () => {
    if (hasNextLine) {
      setCurrentLineIndex(i => i + 1);
      resetPracticeState();
    }
  };

  const forcePrevLine = () => {
    if (currentLineIndex > 0) {
      setCurrentLineIndex(i => i - 1);
      resetPracticeState();
    }
  };

  const handleNextLine = () => {
    if (currentLineIndex === 0 && !showLangCheckpoint && lang === 'arabic') {
       setShowLangCheckpoint(true);
       return;
    }

    if (hasNextLine && (!analyzed || isMatchSuccess)) {
      setCurrentLineIndex(i => i + 1);
      resetPracticeState();
    }
  };

  const handleTryAgain = () => {
    resetPracticeState();
    if (audioRef.current) {
       try { audioRef.current.currentTime = getApproximateStartTime(currentLineIndex, audioUrl); } catch(e) {}
    }
  };

  const renderTargetText = () => {
    const targetText = lang === 'arabic' ? currentLine.arabic : currentLine.transliteration;
    const words = targetText.split(/\s+/);
    const spokenText = isRecording ? interimDisplay : lastTranscript;
    const spokenWords = normalizeArabic(spokenText || "").toLowerCase().split(/\s+/);
    
    return words.map((w, i) => {
       const strippedTarget = normalizeArabic(w).toLowerCase();
       const isMatched = spokenWords.some(sw => 
          (strippedTarget.length > 2 && sw.startsWith(strippedTarget.substring(0, 3))) || 
          (strippedTarget.includes(sw) && sw.length > 2) || sw.includes(strippedTarget)
       );
       
       return (
          <span key={i} className={`transition-colors duration-500 ${isMatched && (isRecording || analyzed) ? "text-emerald-500 drop-shadow-[0_0_12px_rgba(16,185,129,0.4)]" : "text-primary"}`}>
             {w}{' '}
          </span>
       );
    });
  };

  const renderHighlightedText = (text) => {
     if (!text) return null;
     const words = text.split(/\s+/);
     const targetText = lang === 'arabic' ? currentLine.arabic : currentLine.transliteration;
     const targetWords = normalizeArabic(targetText).toLowerCase().split(' ');
     
     return words.map((w, i) => {
        if (!w.trim()) return <span key={i}> </span>;
        const stripped = normalizeArabic(w).toLowerCase();
        const isMatch = targetWords.some(tw => 
           (tw.length > 2 && stripped.startsWith(tw.substring(0, 3))) || 
           tw.includes(stripped) || stripped.includes(tw)
        );
        return (
           <span key={i} className={`transition-colors duration-300 ${isMatch ? "text-primary" : "text-error drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]"}`}>
              {w}{' '}
           </span>
        );
     });
  };

  // Helper function to determine text color based on score
  const getScoreColorClass = () => {
    if (!analyzed) return 'text-on-surface dark:text-stone-100';
    if (scores.rhythm >= 80) return 'text-emerald-500 dark:text-emerald-400';
    if (scores.rhythm >= 50) return 'text-amber-500 dark:text-amber-400';
    return 'text-red-500 dark:text-red-400';
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen pb-32 pattern-bg">
      {/* Native Audio Engine for reference audio */}
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onLoadedMetadata={() => {
             if (audioRef.current) {
                try { audioRef.current.currentTime = getApproximateStartTime(currentLineIndex, audioUrl); } catch(e) {}
             }
          }}
          onTimeUpdate={() => {
             if (audioRef.current && playing) {
                const currentEndTime = hasNextLine ? getApproximateStartTime(currentLineIndex + 1, audioUrl) : (audioRef.current.duration || 999);
                if (audioRef.current.currentTime >= currentEndTime) {
                   audioRef.current.pause();
                   setPlaying(false);
                   try { audioRef.current.currentTime = getApproximateStartTime(currentLineIndex, audioUrl); } catch(e) {}
                }
             }
          }}
          onEnded={() => {
             setPlaying(false);
             if (audioRef.current) {
                try { audioRef.current.currentTime = getApproximateStartTime(currentLineIndex); } catch(e) {}
             }
          }}
          className="hidden"
        />
      )}

      {/* TopAppBar */}
      <header className="flex items-center justify-between px-6 py-4 w-full sticky top-0 z-50 bg-[#f9f9f7]/80 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(26,28,27,0.04)]">
        <button onClick={() => navigate('/learning')} className="p-2 text-primary hover:bg-surface-container-low transition-colors duration-300 rounded-full active:scale-95">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="font-headline font-bold text-2xl text-primary tracking-tight">Digital Sanctuary</h1>
        <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border-2 border-primary/10">
          <img alt="Learner Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADkZkFENg7CuQa7ACR0d-TMgcrCZvVzLCW7F0BQ78sWIwDN9uGTROl_2v_Fp2E_bZoVaTnCCfDKU601opLE7idnNgNgDXbOTLX3B67SISGS5TvRSPp5j56MOEu1mB486a59t_rfOCaQyS2iFD7zPlhfupr8PHHFAJsa5Hd_iUPQuG6qRTRjlQgIwSoaTsfEXg64wvnq9WNGhpX-9QoUzzQUBKOg0ZmqLgH1vUrvb9PmwTV8bLJMCoWxbbt87qCwqO58P0xK7G6Xos"/>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-8 space-y-12">
        {/* Header & Breadcrumb */}
        <section className="space-y-2">
          <p className="font-label text-[11px] font-medium tracking-[0.15em] uppercase text-outline">Maqamat Masterclass • Ayat {currentLineIndex + 1}/{adhanLines.length}</p>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary tracking-tight">{title}</h2>
        </section>

        {/* Player & Waveform Section */}
        <section className="bg-surface-container-lowest rounded-[40px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden">
          {/* Decorative Pattern Whisper */}
          <div className="absolute -right-10 -top-10 opacity-10 rotate-12">
            <span className="material-symbols-outlined text-[160px]">mosque</span>
          </div>
          <div className="relative z-10 space-y-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-outline text-sm font-medium">Reference Audio • {reciterName}</span>
                <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">{maqam}</span>
              </div>
              
              <div className="relative w-full z-20">
                 <select 
                    value={currentLineIndex} 
                    onChange={(e) => {
                       const newIndex = parseInt(e.target.value);
                       setCurrentLineIndex(newIndex);
                       resetPracticeState();
                    }}
                    className="w-full bg-surface border border-outline/20 rounded-xl px-4 py-3 pr-10 font-body text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer hover:bg-surface-container-low transition-colors"
                 >
                    {adhanLines.map((line, idx) => (
                       <option key={idx} value={idx} className="bg-surface text-on-surface py-2">
                          Line {idx + 1}: {lang === 'arabic' ? line.arabic : line.transliteration}
                       </option>
                    ))}
                 </select>
                 <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-outline">
                    <span className="material-symbols-outlined">expand_more</span>
                 </div>
              </div>
            </div>
            
            {/* Visual Waveform Simulation */}
            <div className="flex items-end justify-center gap-1 h-24 px-4">
              {[0.33, 0.5, 0.66, 1, 0.8, 0.6, 0.8, 1, 0.66, 0.5, 0.33, 0.5, 0.66, 1, 0.8, 0.6].map((h, i) => (
                <div key={i} className={`w-1.5 rounded-full transition-all duration-300 ${playing ? 'bg-primary animate-pulse' : 'bg-primary/20'}`} style={{ height: `${h * 100}%` }}></div>
              ))}
            </div>

            <div className="flex items-center gap-6 justify-center">
              <button onClick={forcePrevLine} disabled={currentLineIndex === 0} className="text-primary hover:scale-110 transition-transform disabled:opacity-50">
                <span className="material-symbols-outlined text-3xl">skip_previous</span>
              </button>
              <button onClick={togglePlay} className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-lg active:scale-95 transition-all">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {playing ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <button onClick={forceNextLine} disabled={!hasNextLine} className="text-primary hover:scale-110 transition-transform disabled:opacity-50">
                <span className="material-symbols-outlined text-3xl">skip_next</span>
              </button>
            </div>
          </div>
        </section>

        {/* Transcription Section */}
        <section className="text-center space-y-6 py-8">
          <h3 className={`font-headline leading-relaxed ${lang === 'arabic' ? 'text-5xl md:text-7xl' : 'text-4xl md:text-6xl'}`} dir={lang === 'arabic' ? "rtl" : "ltr"}>
            {renderTargetText()}
          </h3>
          <div className="space-y-1">
            {lang === 'arabic' && <p className="font-body text-xl text-on-surface font-medium italic">{currentLine.transliteration}</p>}
            <p className="font-label text-sm text-outline tracking-wider uppercase">"{currentLine.translation}"</p>
          </div>
        </section>

        {/* Interaction & Feedback Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Record Panel */}
          <div className="md:col-span-7 bg-surface-container-low rounded-[32px] p-8 flex flex-col items-center justify-center space-y-8 min-h-[340px]">
            <p className="font-label text-xs tracking-widest text-outline uppercase font-semibold">Tutor Mode: Listen & Repeat</p>
            
            <label className="flex items-center gap-2 cursor-pointer bg-surface-container py-2 px-4 rounded-full hover:bg-surface-variant transition-colors border border-outline-variant/30">
              <input type="checkbox" checked={playWhileRecording} onChange={(e) => setPlayWhileRecording(e.target.checked)} className="accent-primary w-4 h-4" />
              <span className="text-sm font-medium text-on-surface-variant">Play reference audio while recording</span>
            </label>

            <div className="relative">
              {isRecording && <div className="absolute inset-0 bg-primary/20 rounded-full scale-[1.8] blur-xl animate-pulse"></div>}
              <button onClick={handleMicClick} className={`relative w-28 h-28 rounded-full bg-white border-8 border-surface-container-high flex items-center justify-center shadow-xl hover:shadow-2xl transition-all active:scale-90 z-10 ${isRecording ? 'text-primary' : 'text-error'}`}>
                <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {isRecording ? 'stop' : 'mic'}
                </span>
              </button>
            </div>
            <div className="text-center">
              <p className="font-body text-primary font-bold text-lg">{isRecording ? "Listening..." : "Tap to start recording"}</p>
              <p className="font-body text-outline text-sm">Aim for a smooth flow in {maqam}</p>
              
              {/* Live Transcribing or Final Text */}
              {(interimDisplay || lastTranscript) && (
                <div className="mt-4 p-4 bg-surface-container rounded-[24px] border border-outline-variant w-full max-w-sm mx-auto overflow-hidden transition-all duration-500">
                  <p className="font-label text-[10px] uppercase text-outline mb-2 font-bold tracking-widest flex items-center justify-center gap-2">
                    {isRecording ? <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span> : null}
                    {isRecording ? "Live Transcribing..." : "What we heard"}
                  </p>
                  <div className="font-headline text-3xl font-medium leading-relaxed" dir={lang === 'arabic' ? 'rtl' : 'ltr'}>
                    {renderHighlightedText(isRecording ? interimDisplay : lastTranscript)}
                  </div>
                </div>
              )}
              
              {analyzed && !isMatchSuccess && (
                <div className="mt-4 p-3 bg-error-container text-on-error-container rounded-xl font-bold animate-pulse">
                  {failureReason}
                </div>
              )}
            </div>
          </div>

          {/* Feedback Panel */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* Accuracy Score */}
            <div className={`bg-secondary-container rounded-[32px] p-6 flex flex-col justify-between h-auto gap-4 transition-colors duration-500 ${analyzed && scores.rhythm >= 80 ? 'bg-primary-fixed-dim' : ''}`}>
              <div className="flex justify-between items-start">
                <span className="font-label text-xs uppercase font-bold text-on-secondary-container">Performance Analysis</span>
                <span className="material-symbols-outlined text-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
              <div className="flex flex-wrap gap-6 items-end">
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-6xl font-bold text-on-secondary-container">{scores.accuracy}</span>
                  <span className="font-headline text-2xl text-on-secondary-container/60">%</span>
                  <p className="font-label text-[10px] uppercase font-bold text-on-secondary-container/80 -mt-1">Accuracy</p>
                </div>
                <div className="flex items-baseline gap-2 border-l border-on-secondary-container/20 pl-6">
                  <span className="font-headline text-4xl font-bold text-on-secondary-container">{scores.rhythm}</span>
                  <span className="font-headline text-xl text-on-secondary-container/60">%</span>
                  <p className="font-label text-[10px] uppercase font-bold text-on-secondary-container/80 -mt-1">Rhythm</p>
                </div>
              </div>
            </div>

            {/* Rhythm & Stretch Timeline Analysis */}
            <div className="bg-surface-container-highest rounded-[32px] p-6 space-y-5 flex-1 flex flex-col justify-center">
              <div className="flex justify-between items-center">
                <span className="font-label text-xs uppercase font-bold text-outline">Stretch Analysis</span>
                {analyzed && (
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${scores.rhythm >= 80 ? 'bg-primary-fixed text-on-primary-fixed' : 'bg-error-container text-on-error-container'}`}>
                    {scores.rhythm >= 80 ? 'FLOW PERFECT' : 'TIMING MISMATCH'}
                  </span>
                )}
              </div>
              {analyzed ? (
                 <div className="space-y-4">
                    <p className="text-sm font-medium text-on-surface-variant">Your Madd Length: <strong className="text-primary">{scores.measuredMadd?.toFixed(1)}s</strong></p>
                    <p className="text-sm font-medium text-on-surface-variant">Target Length: <strong className="text-primary">{scores.targetMadd?.toFixed(1)}s</strong></p>
                    <div className="w-full bg-outline-variant/30 h-2 rounded-full overflow-hidden">
                       <div className={`h-full rounded-full transition-all ${scores.rhythm >= 80 ? 'bg-primary' : 'bg-error'}`} style={{ width: `${Math.min(100, (scores.measuredMadd / scores.targetMadd) * 100)}%` }}></div>
                    </div>
                 </div>
              ) : (
                 <p className="text-sm text-outline italic text-center py-4">Record your voice to see timeline analysis.</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <section className="flex flex-col md:flex-row gap-4 pt-4 pb-12 relative">
          {showLangCheckpoint ? (
             <div className="w-full bg-surface-container-high rounded-[32px] p-8 flex flex-col items-center justify-center space-y-6 animate-fade-in-up">
                <h4 className="font-headline text-2xl text-primary text-center">Excellent! You completed the first line.</h4>
                <p className="text-outline text-center max-w-md">Would you like to continue reading in Arabic script, or switch to English Transliteration?</p>
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                   <button onClick={() => { setLang('arabic'); setShowLangCheckpoint(false); handleNextLine(); }} className="flex-1 max-w-[200px] bg-primary text-white font-bold py-4 rounded-full hover:shadow-lg transition-all">Keep Arabic</button>
                   <button onClick={() => { setLang('english'); setShowLangCheckpoint(false); handleNextLine(); }} className="flex-1 max-w-[200px] bg-secondary-container text-on-secondary-container font-bold py-4 rounded-full hover:shadow-lg transition-all">Switch to English</button>
                </div>
             </div>
          ) : (
            <>
              {currentLineIndex > 0 && (
                <button onClick={forcePrevLine} className="flex-[0.5] bg-surface-container-high text-primary font-bold py-5 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all active:scale-95 duration-300">
                  <span className="material-symbols-outlined text-2xl">arrow_back</span>
                </button>
              )}
              <button onClick={handleTryAgain} className="flex-1 bg-surface-container-high text-primary font-bold py-5 rounded-full flex items-center justify-center gap-2 hover:bg-surface-variant transition-colors duration-300">
                <span className="material-symbols-outlined">refresh</span>
                Try Again
              </button>
              
              {hasNextLine ? (
                <button 
                  onClick={handleNextLine} 
                  disabled={analyzed && !isMatchSuccess}
                  className={`flex-[2] font-bold py-5 rounded-full flex items-center justify-center gap-2 shadow-xl transition-all ${
                    analyzed && !isMatchSuccess 
                      ? 'bg-surface-container-high text-outline opacity-50 cursor-not-allowed shadow-none' 
                      : 'bg-primary text-white hover:shadow-2xl active:scale-[0.98]'
                  }`}>
                  {analyzed && !isMatchSuccess ? "Pass this line to continue" : `Next Line: ${nextLine.transliteration}`}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              ) : (
                <button 
                  onClick={() => navigate('/learning')} 
                  disabled={analyzed && !isMatchSuccess}
                  className={`flex-[2] font-bold py-5 rounded-full flex items-center justify-center gap-2 shadow-xl transition-all ${
                    analyzed && !isMatchSuccess 
                      ? 'bg-surface-container-high text-outline opacity-50 cursor-not-allowed shadow-none' 
                      : 'bg-primary text-white hover:shadow-2xl active:scale-[0.98]'
                  }`}>
                  {analyzed && !isMatchSuccess ? "Pass this line to finish" : "Complete Session"}
                  <span className="material-symbols-outlined">check_circle</span>
                </button>
              )}
            </>
          )}
        </section>
      </main>

      <NavBar />
    </div>
  );
}

export default function TutorWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <Tutor />
    </ErrorBoundary>
  );
}
