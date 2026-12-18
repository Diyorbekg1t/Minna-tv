"use client";

import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  Volume1,
  VolumeX,
  Maximize,
  Minimize,
  Subtitles,
  Gauge,
  PictureInPicture,
  Check,
  BookOpen,
  Volume2 as SoundIcon,
  Bookmark,
  BookmarkCheck,
  X,
  Languages,
  ToggleLeft,
  ToggleRight,
  Trash2,
  Sparkles,
  Globe2,
  ChevronDown,
  Headphones,
} from "lucide-react";
import { Movie } from "../data";
import {
  SubtitleCue,
  sampleSubtitles,
  lookupWord,
  VocabularyWord,
  SupportedLanguage,
  supportedLanguages,
  audioDubTracks,
  AudioDubTrack,
} from "../data/subtitles";

interface VideoPlayerProps {
  movie: Movie;
  onBack?: () => void;
  isOpen?: boolean;
}

export default function VideoPlayer({
  movie,
  onBack,
  isOpen = true,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hideControlsTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activeCueRef = useRef<HTMLDivElement>(null);
  const transcriptScrollContainerRef = useRef<HTMLDivElement>(null);

  // Audio Dubbing state & video source
  const [selectedAudioId, setSelectedAudioId] = useState("en-atmos");
  const [activeAudioDub, setActiveAudioDub] = useState<AudioDubTrack>(audioDubTracks[0]);
  const [videoSrc, setVideoSrc] = useState(
    movie.videoUrl || audioDubTracks[0].streamUrl
  );
  const [audioSwitchHud, setAudioSwitchHud] = useState<string | null>(null);

  // Core playback states
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedPercent, setBufferedPercent] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isControlsVisible, setIsControlsVisible] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [showAudioSubMenu, setShowAudioSubMenu] = useState(false);
  const [showAudioDubQuickMenu, setShowAudioDubQuickMenu] = useState(false);

  // Subtitle Language Selection state
  const [selectedSubtitleLang, setSelectedSubtitleLang] = useState<SupportedLanguage | "off">("uz");
  const [isHoveringTimeline, setIsHoveringTimeline] = useState(false);
  const [hoverTime, setHoverTime] = useState(0);
  const [hoverPosition, setHoverPosition] = useState(0);

  // Floating Sidebar state (Hardware accelerated overlay)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<"transcript" | "vocabulary">("transcript");
  const [showDualSubtitles, setShowDualSubtitles] = useState(true);
  const [autoPauseAfterLine, setAutoPauseAfterLine] = useState(false);
  const [lastAutoPausedCueId, setLastAutoPausedCueId] = useState<number | null>(null);
  const [showLangDropdownInSidebar, setShowLangDropdownInSidebar] = useState(false);

  // Click-to-Translate Popover states
  const [activeWordInfo, setActiveWordInfo] = useState<VocabularyWord | null>(null);
  const [savedWords, setSavedWords] = useState<VocabularyWord[]>([
    lookupWord("severed", "uz"),
    lookupWord("bifurcated", "uz"),
  ]);

  const cues: SubtitleCue[] = sampleSubtitles[movie.id] || sampleSubtitles[1];

  // Detect active cue
  const activeCue = cues.find(
    (c) => currentTime >= c.startTime && currentTime < c.endTime
  );

  // Active subtitle language details
  const currentSubtitleLangOption =
    supportedLanguages.find((l) => l.code === selectedSubtitleLang);

  // Switch Audio Dubbing track dynamically with time & state preservation
  const handleSelectAudioDub = (track: AudioDubTrack) => {
    if (track.id === selectedAudioId) return;

    const currentVid = videoRef.current;
    const savedTime = currentVid ? currentVid.currentTime : currentTime;
    const wasPlaying = currentVid ? !currentVid.paused : isPlaying;

    setSelectedAudioId(track.id);
    setActiveAudioDub(track);
    setVideoError(false);
    setVideoSrc(track.streamUrl);

    // Show Apple TV HUD banner
    setAudioSwitchHud(`Audio Dub: ${track.nativeName} • ${track.quality}`);
    setTimeout(() => {
      setAudioSwitchHud(null);
    }, 2800);

    // Close menus
    setShowAudioDubQuickMenu(false);
    setShowAudioSubMenu(false);

    // Reconnect video time after source change
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = savedTime;
        if (wasPlaying) {
          videoRef.current.play().catch(() => {});
          setIsPlaying(true);
        }
      }
    }, 150);
  };

  // Auto-pause at end of current cue if enabled
  useEffect(() => {
    if (autoPauseAfterLine && activeCue && isPlaying) {
      if (
        currentTime >= activeCue.endTime - 0.25 &&
        lastAutoPausedCueId !== activeCue.id
      ) {
        if (videoRef.current) {
          videoRef.current.pause();
          setIsPlaying(false);
          setLastAutoPausedCueId(activeCue.id);
          setIsControlsVisible(true);
        }
      }
    }
  }, [currentTime, activeCue, autoPauseAfterLine, isPlaying, lastAutoPausedCueId]);

  // Smooth auto-scroll active cue into view
  useEffect(() => {
    if (activeCue && activeCueRef.current && sidebarTab === "transcript" && isSidebarOpen) {
      activeCueRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [activeCue?.id, sidebarTab, isSidebarOpen]);

  // Format time
  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
    }
    return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Reset auto-hide controls timer
  const handleUserActivity = useCallback(() => {
    setIsControlsVisible(true);
    if (hideControlsTimerRef.current) {
      clearTimeout(hideControlsTimerRef.current);
    }
    if (!activeWordInfo && !showAudioSubMenu && !showAudioDubQuickMenu) {
      hideControlsTimerRef.current = setTimeout(() => {
        if (isPlaying && !isSidebarOpen) {
          setIsControlsVisible(false);
          setShowSpeedMenu(false);
          setShowAudioSubMenu(false);
          setShowAudioDubQuickMenu(false);
        }
      }, 3500);
    }
  }, [isPlaying, isSidebarOpen, activeWordInfo, showAudioSubMenu, showAudioDubQuickMenu]);

  useEffect(() => {
    if (hideControlsTimerRef.current) {
      clearTimeout(hideControlsTimerRef.current);
    }
    if (!activeWordInfo && !showAudioSubMenu && !showAudioDubQuickMenu && isPlaying && !isSidebarOpen) {
      hideControlsTimerRef.current = setTimeout(() => {
        setIsControlsVisible(false);
        setShowSpeedMenu(false);
        setShowAudioSubMenu(false);
        setShowAudioDubQuickMenu(false);
      }, 3500);
    }
    return () => {
      if (hideControlsTimerRef.current) {
        clearTimeout(hideControlsTimerRef.current);
      }
    };
  }, [isPlaying, isSidebarOpen, activeWordInfo, showAudioSubMenu, showAudioDubQuickMenu]);

  // Play / Pause safely synced with native media element
  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setVideoError(false);
      video.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    } else {
      video.pause();
      setIsPlaying(false);
      setIsControlsVisible(true);
    }
  }, []);

  const handleSkip = useCallback(
    (seconds: number) => {
      if (videoRef.current) {
        videoRef.current.currentTime = Math.max(
          0,
          Math.min(videoRef.current.duration, videoRef.current.currentTime + seconds)
        );
        handleUserActivity();
      }
    },
    [handleUserActivity]
  );

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      videoRef.current.muted = newVol === 0;
      setIsMuted(newVol === 0);
    }
  };

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted && volume === 0) {
        setVolume(0.5);
        videoRef.current.volume = 0.5;
      }
    }
  }, [isMuted, volume]);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  }, []);

  const togglePiP = async () => {
    if (videoRef.current) {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoRef.current.requestPictureInPicture();
        }
      } catch (err) {
        console.error("Picture-in-picture failed:", err);
      }
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setShowSpeedMenu(false);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "arrowleft":
        case "j":
          e.preventDefault();
          handleSkip(-10);
          break;
        case "arrowright":
        case "l":
          e.preventDefault();
          handleSkip(10);
          break;
        case "arrowup":
          e.preventDefault();
          handleVolumeChange(Math.min(1, volume + 0.1));
          break;
        case "arrowdown":
          e.preventDefault();
          handleVolumeChange(Math.max(0, volume - 0.1));
          break;
        case "m":
          e.preventDefault();
          toggleMute();
          break;
        case "f":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "escape":
          if (activeWordInfo) {
            setActiveWordInfo(null);
          } else if (isSidebarOpen) {
            setIsSidebarOpen(false);
          } else if (showAudioSubMenu || showAudioDubQuickMenu) {
            setShowAudioSubMenu(false);
            setShowAudioDubQuickMenu(false);
          } else if (!document.fullscreenElement && onBack) {
            onBack();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    togglePlay,
    handleSkip,
    volume,
    toggleMute,
    toggleFullscreen,
    onBack,
    activeWordInfo,
    showAudioSubMenu,
    showAudioDubQuickMenu,
    isSidebarOpen,
  ]);

  // Video element listeners
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      if (video.buffered.length > 0 && video.duration > 0) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
        setBufferedPercent((bufferedEnd / video.duration) * 100);
      }
    };

    const onLoadedMetadata = () => {
      setDuration(video.duration);
      video.volume = volume;
    };

    const onEnded = () => {
      setIsPlaying(false);
      setIsControlsVisible(true);
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("ended", onEnded);

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("ended", onEnded);
    };
  }, [volume]);

  // Scrubber seeking
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const targetTime = pos * duration;
    if (videoRef.current && !isNaN(targetTime)) {
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const handleMouseMoveTimeline = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setHoverPosition(pos * 100);
    setHoverTime(pos * duration);
  };

  // Click on a word inside subtitle cue
  const handleWordClick = (rawWord: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    const currentLangKey = selectedSubtitleLang === "off" ? "uz" : selectedSubtitleLang;
    const wordData = lookupWord(rawWord, currentLangKey);
    setActiveWordInfo(wordData);
    setIsControlsVisible(true);
  };

  // Pronounce word
  const speakWord = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Toggle save word
  const handleToggleSaveWord = (wordObj: VocabularyWord) => {
    const exists = savedWords.some((w) => w.word === wordObj.word);
    if (exists) {
      setSavedWords((prev) => prev.filter((w) => w.word !== wordObj.word));
    } else {
      setSavedWords((prev) => [wordObj, ...prev]);
    }
  };

  if (!isOpen) return null;

  const currentPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const activeTranslationKey = selectedSubtitleLang === "off" ? "uz" : selectedSubtitleLang;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleUserActivity}
      onClick={handleUserActivity}
      className={`fixed inset-0 z-50 bg-black text-white select-none overflow-hidden ${
        !isControlsVisible && !activeWordInfo && !isSidebarOpen
          ? "cursor-none"
          : "cursor-default"
      }`}
    >
      {/* HUD Notification Pill for Audio Dubbing Change */}
      {audioSwitchHud && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2 rounded-full bg-black/85 backdrop-blur-2xl border border-white/20 text-white text-xs font-semibold shadow-2xl flex items-center gap-2 pointer-events-none animate-modal-in">
          <Headphones className="w-4 h-4 text-cyan-300" />
          <span>{audioSwitchHud}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. STABLE FIXED VIDEO CONTAINER (Zero Reflow / Zero HTML5 Player Resizing) */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 w-full h-full bg-black flex items-center justify-center overflow-hidden">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={movie.backdropImage}
          autoPlay
          playsInline
          className="w-full h-full object-contain bg-black"
          onClick={togglePlay}
          onPlay={() => {
            setIsPlaying(true);
            setVideoError(false);
          }}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false);
            setVideoError(true);
            setIsControlsVisible(true);
          }}
        />

        {videoError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/75 backdrop-blur-md px-6 text-center space-y-3">
            <p className="text-base font-semibold text-[#f5f5f7]">
              Unable to load video stream right now
            </p>
            <p className="text-sm text-[#a1a1a6] max-w-md">
              Check your connection or try switching the audio track or retrying playback.
            </p>
            <button
              onClick={() => {
                setVideoError(false);
                videoRef.current?.load();
                videoRef.current?.play().catch(() => {});
              }}
              className="px-5 py-2 rounded-full bg-white text-[#1d1d1f] text-sm font-semibold hover:bg-[#e8e8ed] transition cursor-pointer"
            >
              Retry playback
            </button>
          </div>
        )}

        {/* In-Video Bottom Subtitle Overlay (Displayed cleanly when sidebar is closed) */}
        {!isSidebarOpen && selectedSubtitleLang !== "off" && activeCue && (
          <div className="absolute bottom-24 sm:bottom-28 inset-x-0 flex flex-col items-center pointer-events-none px-6 text-center animate-modal-in z-30">
            <div className="bg-black/75 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-white/10 shadow-2xl space-y-1 max-w-2xl">
              <p className="text-base sm:text-lg font-semibold text-white drop-shadow-md">
                {activeCue.textEn}
              </p>
              {showDualSubtitles && (
                <p className="text-xs sm:text-sm text-cyan-200/90 font-light">
                  {activeCue.translations[activeTranslationKey] || activeCue.translations.uz}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Ambient Top & Bottom Dark Vignettes */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            isControlsVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/90 via-black/40 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
        </div>

        {/* Top Bar Overlay */}
        <div
          className={`absolute top-0 inset-x-0 p-5 sm:p-7 flex items-center justify-between z-40 transition-all duration-300 ${
            isControlsVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          {/* Back button */}
          <button
            onClick={onBack}
            className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-full bg-black/60 hover:bg-white/20 active:scale-95 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-medium text-white flex items-center gap-2 transition cursor-pointer shadow-lg"
            aria-label="Back to Browse"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Browse</span>
          </button>

          {/* Title, Audio Dub & Subtitle Language Badges */}
          <div className="flex items-center gap-3 text-right">
            <div className="hidden sm:block">
              <h2 className="text-sm sm:text-base font-bold text-white tracking-tight drop-shadow-md truncate max-w-xs">
                {movie.title}
              </h2>
              <p className="text-xs text-neutral-400">
                {movie.duration || "minna tv"}
              </p>
            </div>

            {/* Audio Dubbing Quick Button */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowAudioDubQuickMenu(!showAudioDubQuickMenu);
                  setShowAudioSubMenu(false);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-[11px] font-semibold text-neutral-200 hover:bg-white/10 active:scale-95 transition cursor-pointer"
                title="Change Spoken Audio Dub"
              >
                <Headphones className="w-3.5 h-3.5 text-cyan-300" />
                <span>
                  {activeAudioDub.flag} {activeAudioDub.name}
                </span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              {/* Quick Audio Dub Popover Dropdown */}
              {showAudioDubQuickMenu && (
                <div className="absolute right-0 top-11 w-64 rounded-2xl bg-[#0c0c0e]/95 backdrop-blur-2xl border border-white/20 p-2 shadow-2xl text-xs space-y-1 z-50 animate-modal-in">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-neutral-400 uppercase tracking-wider border-b border-white/10">
                    Select Spoken Audio Dub
                  </div>
                  {audioDubTracks.map((dub) => (
                    <button
                      key={dub.id}
                      onClick={() => handleSelectAudioDub(dub)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition cursor-pointer ${
                        selectedAudioId === dub.id
                          ? "bg-white text-black font-semibold"
                          : "text-neutral-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{dub.flag}</span>
                        <span>{dub.name}</span>
                        <span className="text-[9px] px-1 py-0.2 rounded bg-white/10 text-neutral-400">
                          {dub.badge}
                        </span>
                      </div>
                      {selectedAudioId === dub.id && (
                        <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-[11px] font-semibold text-neutral-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>4K • Atmos</span>
            </div>

            {/* Top Bar Toggle for Learning Mode */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={`px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                isSidebarOpen
                  ? "bg-white text-black border-white shadow-md"
                  : "bg-black/60 border-white/20 text-white hover:bg-white/10"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isSidebarOpen ? "Hide Transcript" : "Transcript & Learn"}</span>
              <span className="sm:hidden">{isSidebarOpen ? "Hide" : "Transcript"}</span>
            </button>
          </div>
        </div>

        {/* Center Overlay Controls */}
        <div
          className={`absolute inset-0 flex items-center justify-center pointer-events-none z-30 transition-all duration-300 ${
            isControlsVisible
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
        >
          <div className="flex items-center gap-5 sm:gap-8 pointer-events-auto">
            {/* -10s Rewind */}
            <button
              onClick={() => handleSkip(-10)}
              className="w-12 h-12 sm:w-15 sm:h-15 rounded-full bg-black/50 hover:bg-white/20 active:scale-90 border border-white/15 backdrop-blur-xl text-white flex flex-col items-center justify-center transition-all duration-200 shadow-xl cursor-pointer group"
              title="Rewind 10 seconds"
            >
              <RotateCcw className="w-5 h-5 transition-transform group-hover:-rotate-12" />
              <span className="text-[10px] font-bold mt-0.5 tracking-tight">-10</span>
            </button>

            {/* Large Center Play / Pause Button */}
            <button
              onClick={togglePlay}
              className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white/25 hover:bg-white/35 active:scale-95 border-2 border-white/30 backdrop-blur-2xl text-white flex items-center justify-center transition-all duration-200 shadow-[0_0_35px_rgba(255,255,255,0.2)] cursor-pointer group"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 sm:w-10 sm:h-10 fill-white" />
              ) : (
                <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-white ml-1 transition-transform group-hover:scale-105" />
              )}
            </button>

            {/* +10s Forward */}
            <button
              onClick={() => handleSkip(10)}
              className="w-12 h-12 sm:w-15 sm:h-15 rounded-full bg-black/50 hover:bg-white/20 active:scale-90 border border-white/15 backdrop-blur-xl text-white flex flex-col items-center justify-center transition-all duration-200 shadow-xl cursor-pointer group"
              title="Forward 10 seconds"
            >
              <RotateCw className="w-5 h-5 transition-transform group-hover:rotate-12" />
              <span className="text-[10px] font-bold mt-0.5 tracking-tight">+10</span>
            </button>
          </div>
        </div>

        {/* Bottom Control Bar Dock */}
        <div
          className={`absolute bottom-0 inset-x-0 p-3 sm:p-6 flex justify-center z-40 transition-all duration-300 ${
            isControlsVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <div className="w-full max-w-4xl rounded-[22px] bg-[#0c0c0e]/85 backdrop-blur-2xl border border-white/15 p-3.5 sm:p-4 shadow-2xl shadow-black/90 space-y-3">
            {/* Scrubber Bar */}
            <div className="relative w-full py-1">
              <div
                onClick={handleSeek}
                onMouseEnter={() => setIsHoveringTimeline(true)}
                onMouseLeave={() => setIsHoveringTimeline(false)}
                onMouseMove={handleMouseMoveTimeline}
                className="relative w-full h-1.5 sm:h-2 rounded-full bg-white/15 hover:h-2.5 transition-all duration-200 cursor-pointer overflow-visible"
              >
                {/* Buffered Progress */}
                <div
                  className="absolute left-0 top-0 bottom-0 bg-white/30 rounded-full pointer-events-none"
                  style={{ width: `${bufferedPercent}%` }}
                />

                {/* Played Progress */}
                <div
                  className="absolute left-0 top-0 bottom-0 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.7)] pointer-events-none"
                  style={{ width: `${currentPercent}%` }}
                />

                {/* Playhead Knob */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] border-2 border-black/40 pointer-events-none"
                  style={{ left: `calc(${currentPercent}% - 7px)` }}
                />

                {/* Timestamp Hover Tooltip */}
                {isHoveringTimeline && (
                  <div
                    className="absolute -top-8 -translate-x-1/2 px-2 py-0.5 rounded-md bg-black/90 border border-white/20 text-[10px] font-mono text-white shadow-xl pointer-events-none"
                    style={{ left: `${hoverPosition}%` }}
                  >
                    {formatTime(hoverTime)}
                  </div>
                )}
              </div>

              {/* Time Indicators */}
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#a1a1a6] mt-1.5 px-0.5">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between pt-0.5">
              {/* Left Controls: Play, Volume */}
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  onClick={togglePlay}
                  className="text-white hover:text-neutral-300 transition cursor-pointer p-1"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                  ) : (
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />
                  )}
                </button>

                {/* Volume Slider */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleMute}
                    className="text-white hover:text-neutral-300 transition cursor-pointer p-1"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-neutral-400" />
                    ) : volume < 0.5 ? (
                      <Volume1 className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>

                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    className="w-14 sm:w-20 h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
              </div>

              {/* Right Controls: Learning Mode, Audio Dubbing, Subtitles, Speed, PiP, Fullscreen */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* 📖 Learning Mode / Transcript Sidebar Toggle */}
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-sm ${
                    isSidebarOpen
                      ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.25)]"
                      : "bg-white/10 hover:bg-white/20 border-white/20 text-white"
                  }`}
                  title="Toggle Language Learning Sidebar"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Transcript &amp; Learn</span>
                  {isSidebarOpen && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse hidden sm:inline" />
                  )}
                </button>

                {/* Audio & Subtitles Menu Button */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowAudioSubMenu(!showAudioSubMenu);
                      setShowSpeedMenu(false);
                      setShowAudioDubQuickMenu(false);
                    }}
                    className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                      showAudioSubMenu
                        ? "bg-white text-black border-white"
                        : "bg-white/10 hover:bg-white/20 border-white/15 text-white"
                    }`}
                    title="Audio Dubbing & Subtitles Selector"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">
                      {activeAudioDub.name} /{" "}
                      {selectedSubtitleLang === "off"
                        ? "Off"
                        : currentSubtitleLangOption?.code.toUpperCase()}
                    </span>
                  </button>

                  {/* Multilingual Audio & Subtitle Selection Popover */}
                  {showAudioSubMenu && (
                    <div
                      className="absolute right-0 bottom-12 w-72 sm:w-80 rounded-2xl bg-[#0c0c0e]/95 backdrop-blur-2xl border border-white/20 p-4 shadow-2xl text-xs space-y-4 z-50 animate-modal-in"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Section 1: Spoken Audio Dubbing */}
                      <div>
                        <div className="flex items-center justify-between pb-1 mb-1 border-b border-white/10">
                          <span className="font-bold text-neutral-300 uppercase tracking-wider text-[10px]">
                            Spoken Audio Dub
                          </span>
                          <span className="text-[10px] text-cyan-300 font-mono">
                            Live Stream Switch
                          </span>
                        </div>
                        <div className="space-y-1 max-h-36 overflow-y-auto scrollbar-hide pt-1">
                          {audioDubTracks.map((dub) => (
                            <button
                              key={dub.id}
                              onClick={() => handleSelectAudioDub(dub)}
                              className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition cursor-pointer ${
                                selectedAudioId === dub.id
                                  ? "bg-white text-black font-semibold shadow-sm"
                                  : "text-neutral-300 hover:text-white hover:bg-white/10"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span>{dub.flag}</span>
                                <span>{dub.name}</span>
                                <span
                                  className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                                    selectedAudioId === dub.id
                                      ? "bg-black/20 text-black"
                                      : "bg-white/10 text-neutral-400"
                                  }`}
                                >
                                  {dub.badge}
                                </span>
                              </div>
                              {selectedAudioId === dub.id && (
                                <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Section 2: Subtitle / CC Translation Language */}
                      <div>
                        <div className="flex items-center justify-between pb-1 mb-1 border-b border-white/10">
                          <span className="font-bold text-neutral-300 uppercase tracking-wider text-[10px]">
                            Translation Subtitles
                          </span>
                          <span className="text-[10px] text-neutral-400">
                            Synced Lyrics
                          </span>
                        </div>
                        <div className="space-y-1 max-h-40 overflow-y-auto scrollbar-hide pt-1">
                          {/* Turn Off Option */}
                          <button
                            onClick={() => {
                              setSelectedSubtitleLang("off");
                            }}
                            className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition cursor-pointer ${
                              selectedSubtitleLang === "off"
                                ? "bg-white text-black font-semibold shadow-sm"
                                : "text-neutral-300 hover:text-white hover:bg-white/10"
                            }`}
                          >
                            <span>Off (No Subtitles)</span>
                            {selectedSubtitleLang === "off" && (
                              <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                            )}
                          </button>

                          {/* Supported Languages */}
                          {supportedLanguages.map((lang) => (
                            <button
                              key={lang.code}
                              onClick={() => {
                                setSelectedSubtitleLang(lang.code);
                              }}
                              className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition cursor-pointer ${
                                selectedSubtitleLang === lang.code
                                  ? "bg-white text-black font-semibold shadow-sm"
                                  : "text-neutral-300 hover:text-white hover:bg-white/10"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span>{lang.flag}</span>
                                <span>{lang.label}</span>
                                <span
                                  className={`text-[10px] ${
                                    selectedSubtitleLang === lang.code
                                      ? "text-neutral-800"
                                      : "text-neutral-400"
                                  }`}
                                >
                                  ({lang.nativeLabel})
                                </span>
                              </div>
                              {selectedSubtitleLang === lang.code && (
                                <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Close button */}
                      <button
                        onClick={() => setShowAudioSubMenu(false)}
                        className="w-full py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-xs text-neutral-300 font-medium text-center transition cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  )}
                </div>

                {/* Playback Speed */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowSpeedMenu(!showSpeedMenu);
                      setShowAudioSubMenu(false);
                      setShowAudioDubQuickMenu(false);
                    }}
                    className={`w-8 h-8 rounded-xl border text-[11px] font-semibold flex items-center justify-center transition cursor-pointer ${
                      showSpeedMenu
                        ? "bg-white text-black border-white"
                        : "bg-white/10 hover:bg-white/20 border-white/15 text-white"
                    }`}
                    title="Playback Speed"
                  >
                    {playbackSpeed}x
                  </button>

                  {/* Speed Popover */}
                  {showSpeedMenu && (
                    <div className="absolute right-0 bottom-11 w-28 rounded-2xl bg-[#0c0c0e]/95 backdrop-blur-2xl border border-white/15 p-1.5 shadow-2xl text-xs space-y-0.5 z-50 animate-modal-in">
                      {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
                        <button
                          key={speed}
                          onClick={() => handleSpeedChange(speed)}
                          className="w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-white/10 text-left transition text-neutral-200 hover:text-white cursor-pointer"
                        >
                          <span>{speed}x</span>
                          {playbackSpeed === speed && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* PiP */}
                <button
                  onClick={togglePiP}
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition cursor-pointer hidden sm:flex"
                  title="Picture-in-Picture"
                >
                  <PictureInPicture className="w-3.5 h-3.5" />
                </button>

                {/* Fullscreen */}
                <button
                  onClick={toggleFullscreen}
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                  title={isFullscreen ? "Exit Fullscreen (f)" : "Fullscreen (f)"}
                >
                  {isFullscreen ? (
                    <Minimize className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4. CLICK-TO-TRANSLATE WORD POPOVER CARD */}
        {activeWordInfo && (
          <div
            className="absolute z-50 bottom-28 left-1/2 -translate-x-1/2 w-full max-w-sm px-4 animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-3xl bg-[#0c0c0e]/95 backdrop-blur-2xl border border-white/20 p-5 shadow-2xl shadow-black/90 text-white space-y-3 relative overflow-hidden">
              {/* Close Button */}
              <button
                onClick={() => setActiveWordInfo(null)}
                className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Word, Phonetics & Pronounce */}
              <div className="flex items-center gap-3 pr-8">
                <div>
                  <h4 className="text-xl font-bold tracking-tight text-white capitalize">
                    {activeWordInfo.word}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-mono text-cyan-300">
                      {activeWordInfo.phonetic}
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      • {activeWordInfo.partOfSpeech}
                    </span>
                  </div>
                </div>

                {/* Pronounce Audio Button */}
                <button
                  onClick={() => speakWord(activeWordInfo.word)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition cursor-pointer shadow-sm"
                  title="Pronounce word aloud"
                >
                  <SoundIcon className="w-4 h-4 text-cyan-300" />
                </button>
              </div>

              {/* Contextual Translation in Selected Target Language */}
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                    Translation ({currentSubtitleLangOption?.label || "Target"})
                  </span>
                  <span className="text-[10px]">
                    {currentSubtitleLangOption?.flag || "🇺🇸"}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">
                  {activeWordInfo.translations[activeTranslationKey] ||
                    activeWordInfo.translations.uz}
                </p>
              </div>

              {/* Example Context */}
              <p className="text-xs text-neutral-300 italic border-l-2 border-cyan-400/50 pl-2.5 py-0.5">
                &ldquo;{activeWordInfo.example}&rdquo;
              </p>

              {/* Action Buttons: Save Word & Resume */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => {
                    handleToggleSaveWord(activeWordInfo);
                  }}
                  className={`flex-1 h-9 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    savedWords.some((w) => w.word === activeWordInfo.word)
                      ? "bg-emerald-500/20 border border-emerald-500/30 text-emerald-300"
                      : "bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                  }`}
                >
                  {savedWords.some((w) => w.word === activeWordInfo.word) ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Saved to Vocabulary</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>+ Save Word</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setActiveWordInfo(null);
                    if (videoRef.current) {
                      videoRef.current.play().catch(() => {});
                      setIsPlaying(true);
                    }
                  }}
                  className="px-4 h-9 rounded-full bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition cursor-pointer flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-black" />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 2. FLOATING GPU-ACCELERATED SIDEBAR (Zero Reflow / Pure CSS Transform)    */}
      {/* ========================================================================= */}
      <aside
        className={`absolute top-0 right-0 bottom-0 w-full sm:w-[380px] md:w-[420px] lg:w-[440px] max-w-full z-40 bg-neutral-950/85 backdrop-blur-2xl border-l border-white/15 shadow-2xl flex flex-col gpu-layer will-change-transform transition-transform duration-300 ease-out ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
        onClick={(e) => e.stopPropagation()}
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-white/10 space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center">
                <Languages className="w-4 h-4 text-cyan-300" />
              </div>
              <div>
                <h3 className="font-bold text-xs sm:text-sm text-white tracking-tight">
                  Transcript &amp; Learning Mode
                </h3>
                <p className="text-[10px] text-neutral-400">
                  Real-time dual subtitles &amp; word translation
                </p>
              </div>
            </div>

            {/* Close sidebar button */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white flex items-center justify-center transition cursor-pointer"
              title="Close sidebar"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Target Language Dropdown Selector in Sidebar Header */}
          <div className="relative">
            <div className="flex items-center justify-between text-[11px] text-neutral-400 mb-1">
              <span>Translation Language:</span>
              <span className="text-cyan-300 font-medium">
                {currentSubtitleLangOption?.flag || "🇺🇸"}{" "}
                {currentSubtitleLangOption?.label || "English"}
              </span>
            </div>
            <button
              onClick={() => setShowLangDropdownInSidebar(!showLangDropdownInSidebar)}
              className="w-full h-9 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white flex items-center justify-between transition cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5 text-cyan-300" />
                <span>
                  {currentSubtitleLangOption?.flag || "🇺🇸"}{" "}
                  {currentSubtitleLangOption?.label || "English"} (
                  {currentSubtitleLangOption?.nativeLabel || "Default"})
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </button>

            {/* Sidebar Language Dropdown Menu */}
            {showLangDropdownInSidebar && (
              <div className="absolute left-0 right-0 top-16 rounded-xl bg-[#0c0c0e]/98 backdrop-blur-2xl border border-white/20 p-1.5 shadow-2xl z-50 animate-modal-in space-y-0.5">
                {supportedLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelectedSubtitleLang(lang.code);
                      setShowLangDropdownInSidebar(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-xs text-left transition cursor-pointer ${
                      selectedSubtitleLang === lang.code
                        ? "bg-white text-black font-semibold"
                        : "text-neutral-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                      <span className="text-[10px] text-neutral-400">
                        ({lang.nativeLabel})
                      </span>
                    </div>
                    {selectedSubtitleLang === lang.code && (
                      <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Tabs: Live Transcript vs Saved Words */}
          <div className="flex p-1 rounded-xl bg-neutral-900 border border-white/10">
            <button
              onClick={() => setSidebarTab("transcript")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                sidebarTab === "transcript"
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Live Transcript
            </button>
            <button
              onClick={() => setSidebarTab("vocabulary")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                sidebarTab === "vocabulary"
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>Saved Words</span>
              <span className="px-1.5 py-0.2 rounded-full bg-cyan-400/20 text-cyan-300 text-[10px]">
                {savedWords.length}
              </span>
            </button>
          </div>

          {/* Learning Feature Toggles */}
          <div className="pt-0.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-300">
            {/* Dual Subtitles Toggle */}
            <button
              onClick={() => setShowDualSubtitles(!showDualSubtitles)}
              className="flex items-center gap-1.5 hover:text-white transition cursor-pointer"
            >
              {showDualSubtitles ? (
                <ToggleRight className="w-4 h-4 text-cyan-400" />
              ) : (
                <ToggleLeft className="w-4 h-4 text-neutral-500" />
              )}
              <span>Dual Subtitles ({selectedSubtitleLang.toUpperCase()})</span>
            </button>

            {/* Auto-pause after line */}
            <button
              onClick={() => setAutoPauseAfterLine(!autoPauseAfterLine)}
              className="flex items-center gap-1.5 hover:text-white transition cursor-pointer"
              title="Auto-pause after each subtitle line to practice pronunciation"
            >
              {autoPauseAfterLine ? (
                <ToggleRight className="w-4 h-4 text-emerald-400" />
              ) : (
                <ToggleLeft className="w-4 h-4 text-neutral-500" />
              )}
              <span>Auto-Pause</span>
            </button>
          </div>
        </div>

        {/* Sidebar Body Content */}
        <div
          ref={transcriptScrollContainerRef}
          className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-hide"
        >
          {sidebarTab === "transcript" ? (
            /* TAB 1: REAL-TIME SYNCED DUAL SUBTITLES */
            <div className="space-y-4">
              <div className="text-[11px] text-neutral-400 pb-1 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-cyan-300" />
                <span>Tap any word to pause &amp; translate</span>
              </div>

              {cues.map((cue) => {
                const isActive = activeCue?.id === cue.id;
                const words = cue.textEn.split(" ");
                const translationText =
                  cue.translations[activeTranslationKey] || cue.translations.uz;

                return (
                  <div
                    key={cue.id}
                    ref={isActive ? activeCueRef : null}
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.currentTime = cue.startTime;
                        setCurrentTime(cue.startTime);
                      }
                    }}
                    className={`relative p-3.5 rounded-2xl transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-white/[0.08] border border-white/20 shadow-xl shadow-cyan-500/5 scale-[1.01]"
                        : "opacity-45 hover:opacity-85 hover:bg-white/[0.03] border border-transparent"
                    }`}
                  >
                    {/* Timestamp chip */}
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-[10px] font-mono font-medium ${
                          isActive ? "text-cyan-300 font-bold" : "text-neutral-500"
                        }`}
                      >
                        {formatTime(cue.startTime)}
                      </span>
                      {isActive && (
                        <span className="flex items-center gap-1 text-[10px] text-cyan-300 font-semibold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                          Live
                        </span>
                      )}
                    </div>

                    {/* Interactive Words */}
                    <p
                      className={`leading-relaxed transition-all ${
                        isActive
                          ? "text-base font-bold text-white tracking-tight"
                          : "text-sm text-neutral-300"
                      }`}
                    >
                      {words.map((w, index) => (
                        <span
                          key={index}
                          onClick={(e) => handleWordClick(w, e)}
                          className={`inline-block mr-1 rounded px-0.5 transition-colors cursor-pointer ${
                            isActive
                              ? "hover:bg-cyan-400/20 hover:text-cyan-200 underline decoration-cyan-400/30 decoration-1 underline-offset-4"
                              : "hover:text-white"
                          }`}
                        >
                          {w}
                        </span>
                      ))}
                    </p>

                    {/* Translation in Selected Language */}
                    {showDualSubtitles && selectedSubtitleLang !== "off" && (
                      <p
                        className={`mt-1.5 text-xs transition-colors ${
                          isActive
                            ? "text-cyan-200/90 font-medium"
                            : "text-neutral-400"
                        }`}
                      >
                        {translationText}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* TAB 2: SAVED VOCABULARY LIST */
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1">
                <span className="text-xs font-semibold text-neutral-300">
                  Collected Vocabulary ({savedWords.length})
                </span>
                {savedWords.length > 0 && (
                  <button
                    onClick={() => setSavedWords([])}
                    className="text-[11px] text-neutral-500 hover:text-rose-400 transition cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {savedWords.length === 0 ? (
                <div className="py-12 text-center text-xs text-neutral-500 space-y-2">
                  <Bookmark className="w-8 h-8 mx-auto text-neutral-600" />
                  <p>No words saved yet.</p>
                  <p className="text-[11px] text-neutral-600">
                    Tap any word in the live transcript to add it here.
                  </p>
                </div>
              ) : (
                savedWords.map((item) => (
                  <div
                    key={item.word}
                    className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all space-y-1.5 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-white capitalize">
                          {item.word}
                        </h4>
                        <span className="text-xs font-mono text-cyan-300">
                          {item.phonetic}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => speakWord(item.word)}
                          className="p-1 text-neutral-400 hover:text-white transition cursor-pointer"
                          title="Pronounce aloud"
                        >
                          <SoundIcon className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            setSavedWords((prev) =>
                              prev.filter((w) => w.word !== item.word)
                            )
                          }
                          className="p-1 text-neutral-500 hover:text-rose-400 transition cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="text-xs text-neutral-200 font-medium flex items-center justify-between">
                      <span>
                        {item.translations[activeTranslationKey] ||
                          item.translations.uz}
                      </span>
                      <span className="text-[10px] text-neutral-400 font-mono">
                        {currentSubtitleLangOption?.flag || "🇺🇸"}
                      </span>
                    </div>

                    <div className="text-[11px] text-neutral-400 italic">
                      &ldquo;{item.example}&rdquo;
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
