import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, storage } from './firebase';
import { createAdhan } from "@firebasegen/default-connector";
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { onAuthStateChanged } from 'firebase/auth';
import NavBar from './NavBar';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [user, setUser] = useState(null);
  
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioFile = new File([audioBlob], `recording_${Date.now()}.webm`, { type: 'audio/webm' });
        setFile(audioFile);
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access is required to record.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleUpload = async () => {
    if (!file || !title || !name || !location) {
      alert("Please fill all fields and select a file!");
      return;
    }

    setIsUploading(true);
    // Create a storage reference
    const storageRef = ref(storage, `adhans/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      },
      (error) => {
        console.error("Upload Error:", error);
        alert("Upload Failed!");
        setIsUploading(false);
      },
      async () => {
        // Upload completed successfully, get URL
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        
        // Save to Firestore Database
        try {
          await createAdhan({
            title: title,
            reciterName: name,
            location: location,
            audioUrl: downloadURL,
            fileName: file.name,
            contentType: file.type
          });
          alert("Adhan Published to Sanctuary successfully!");
          // Reset form
          setFile(null);
          setTitle('');
          setName('');
          setLocation('');
          setUploadProgress(0);
        } catch (e) {
          console.error("Error adding document: ", e);
          alert("Failed to save data!");
        }
        setIsUploading(false);
      }
    );
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-fixed min-h-[100dvh] flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-gradient-to-b from-[#f4f4f2] to-[#f9f9f7] flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <button className="text-[#154212] dark:text-emerald-500 hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="text-2xl font-serif text-[#154212] dark:text-emerald-400 tracking-tighter font-headline italic">Digital Sanctuary</h1>
        </div>
        <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest">
          <img className="w-full h-full object-cover" alt="User" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHm0qIXvn119p3CkIbHyv7bLD-R-_RP2bvg6202yQjYj3mlc4xlvme60XOldHhOWopQVYg6LTcjQs4Dbv794OV3UObIF3DUQ14ZrusKPOUp5-iPHrQLLBhMArQaaPupq_uiB8MFTtdnr1fP_9pDNjdXbhefbWvyRKomP4FpmCd3LeVw2x7wYw9P5Txhym2g_mHMFWmMmmMM5Di6ydJ8NmcpLP2DzvIFYWsobV_vB4uhY1lLwWLfTQ3Rqd-sFX7yNwzoRWBEG7a9HY" />
        </div>
      </header>

      <main className="min-h-screen pb-32 pt-8 px-6 max-w-4xl mx-auto pattern-bg flex-grow">
        {!user ? (
          <div className="flex flex-col items-center justify-center pt-24 space-y-6 text-center">
            <span className="material-symbols-outlined text-6xl text-outline mb-4">lock</span>
            <h2 className="font-headline text-4xl text-primary">Sign in required</h2>
            <p className="text-on-surface-variant max-w-md pb-8">You must be a signed-in member of the sanctuary to share your voice or upload external adhans.</p>
            <Link to="/profile" className="px-8 py-4 bg-primary text-on-primary rounded-full font-bold shadow-lg hover:opacity-80 transition-opacity">
              Go to Profile to Sign In
            </Link>
          </div>
        ) : (
          <>
            {/* Header Section */}
            <section className="mb-12">
              <span className="text-[10px] uppercase tracking-[0.15rem] font-bold text-secondary mb-2 block">Contribution</span>
              <h2 className="text-5xl md:text-6xl font-headline font-bold text-primary leading-tight mb-4">Share Your Voice</h2>
              <p className="text-on-surface-variant max-w-lg leading-relaxed">Record your recitation or upload a high-quality audio file of the Adhan to join our global digital sanctuary.</p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Recording & Upload Column */}
              <div className="lg:col-span-7 space-y-8">
                {/* Main Action Card */}
                <div className={`bg-surface-container-lowest rounded-[32px] p-8 shadow-[0_8px_32px_rgba(26,28,27,0.04)] relative overflow-hidden group ${file ? 'border-2 border-primary-container' : ''}`}>
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700"></div>
                  <div className="relative z-10 flex flex-col items-center text-center py-10">
                    <button onClick={handleMicClick} className={`w-24 h-24 rounded-full ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-gradient-to-br from-primary to-primary-container text-on-primary'} flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300 mb-6`}>
                      <span className="material-symbols-outlined !text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>{isRecording ? 'stop_circle' : 'mic'}</span>
                    </button>
                    <h3 className="text-2xl font-headline font-bold text-primary mb-2">
                      {isRecording ? `Recording... ${Math.floor(recordingTime/60)}:${('0'+(recordingTime%60)).slice(-2)}` : (file ? file.name : "Tap to Record")}
                    </h3>
                    <p className="text-on-surface-variant text-sm mb-8">
                      {file ? `File ready to upload (${(file.size / 1024 / 1024).toFixed(2)} MB)` : "Ensure you are in a quiet environment"}
                    </p>
                    <div className="w-full h-px bg-outline-variant/20 mb-8"></div>
                    <label className="cursor-pointer flex items-center gap-3 text-secondary font-semibold hover:opacity-80 transition-opacity">
                      <span className="material-symbols-outlined">upload_file</span>
                      <span>Or select a file from your device</span>
                      <input accept="audio/*" onChange={handleFileChange} className="hidden" type="file" />
                    </label>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="bg-surface-container-low rounded-[32px] p-8 space-y-6">
                  <h4 className="text-lg font-headline font-bold text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary">edit_note</span>
                    Recording Details
                  </h4>
                  <div className="space-y-4">
                    <div className="relative">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant mb-1 block ml-4">Title of Recitation</label>
                      <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-surface-container-highest border-none border-b-2 border-outline/20 focus:border-primary focus:ring-0 rounded-t-2xl px-4 py-3 transition-colors text-on-surface placeholder:text-on-surface-variant/50" placeholder="e.g. Fajr Adhan in Madinah style" type="text" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="relative">
                        <label className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant mb-1 block ml-4">Mu'adhin Name</label>
                        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-surface-container-highest border-none border-b-2 border-outline/20 focus:border-primary focus:ring-0 rounded-t-2xl px-4 py-3 transition-colors text-on-surface placeholder:text-on-surface-variant/50" placeholder="Full Name" type="text" />
                      </div>
                      <div className="relative">
                        <label className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant mb-1 block ml-4">Location</label>
                        <div className="relative">
                          <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full bg-surface-container-highest border-none border-b-2 border-outline/20 focus:border-primary focus:ring-0 rounded-t-2xl px-4 py-3 pr-10 transition-colors text-on-surface placeholder:text-on-surface-variant/50" placeholder="City, Country" type="text" />
                          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50">location_on</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <button disabled={isUploading} onClick={handleUpload} className={`w-full bg-primary text-on-primary py-5 rounded-full font-bold text-lg transition-all shadow-md active:scale-[0.98] duration-300 ${isUploading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary-container'}`}>
                  {isUploading ? `Publishing... ${Math.round(uploadProgress)}%` : 'Publish to Sanctuary'}
                </button>
              </div>

              {/* Guidelines Column */}
              <aside className="lg:col-span-5 space-y-8">
                <div className="bg-secondary-fixed rounded-[32px] p-8 relative overflow-hidden">
                  <div className="relative z-10">
                    <h4 className="text-2xl font-headline font-bold text-on-secondary-fixed mb-6">Recording Guidelines</h4>
                    <ul className="space-y-6">
                      <li className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-on-secondary-fixed !text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>graphic_eq</span>
                        </div>
                        <div>
                          <p className="font-bold text-on-secondary-fixed">Acoustic Purity</p>
                          <p className="text-sm text-on-secondary-fixed-variant">Record in a carpeted room or a space with soft furnishings to minimize echo and reverb.</p>
                        </div>
                      </li>
                      <li className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-on-secondary-fixed !text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>distance</span>
                        </div>
                        <div>
                          <p className="font-bold text-on-secondary-fixed">Microphone Distance</p>
                          <p className="text-sm text-on-secondary-fixed-variant">Keep your device 15-20cm from your face to avoid 'popping' sounds and distortion.</p>
                        </div>
                      </li>
                      <li className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-on-secondary-fixed !text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>high_quality</span>
                        </div>
                        <div>
                          <p className="font-bold text-on-secondary-fixed">Format Quality</p>
                          <p className="text-sm text-on-secondary-fixed-variant">If uploading, please use .wav or .mp3 formats with a minimum bit rate of 192kbps.</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Decorative Islamic Pattern Overlay */}
                  <div className="absolute bottom-0 right-0 opacity-10 translate-x-1/4 translate-y-1/4">
                    <svg height="200" viewBox="0 0 100 100" width="200">
                      <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor"></path>
                    </svg>
                  </div>
                </div>

                <div className="p-8 border border-outline-variant/30 rounded-[32px] bg-white/50 backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-tertiary-fixed rounded-2xl">
                      <span className="material-symbols-outlined text-on-tertiary-fixed">verified_user</span>
                    </div>
                    <h5 className="font-headline font-bold text-primary">Community Review</h5>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">All contributions are reviewed by our community moderators for quality and adherence to traditional recitation standards before being made public.</p>
                </div>
              </aside>
            </div>
          </>
        )}
      </main>
      <NavBar />
    </div>
  );
}
