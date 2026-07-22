import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  Calendar,
  MapPin,
  Sparkles,
  Volume2,
  VolumeX,
  Send,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Check,
  Heart,
  Phone,
  Compass,
  Gift,
  Shirt,
  Smile,
  Zap,
} from "lucide-react";

interface Particula {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

interface FormDataState {
  name: string;
  phone: string;
  guests: string;
  notes: string;
}

// Frequências das notas musicais para a caixinha de música (em Hz)
const NOTES = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  REST: 0,
};

// Melodia de Caixinha de Música Real (Brahms Lullaby)
const LULLABY_MELODY = [
  { note: NOTES.E4, duration: 0.5 },
  { note: NOTES.E4, duration: 0.5 },
  { note: NOTES.G4, duration: 1.0 },
  { note: NOTES.E4, duration: 0.5 },
  { note: NOTES.E4, duration: 0.5 },
  { note: NOTES.G4, duration: 1.0 },
  { note: NOTES.E4, duration: 0.5 },
  { note: NOTES.G4, duration: 0.5 },
  { note: NOTES.C5, duration: 1.0 },
  { note: NOTES.B4, duration: 0.5 },
  { note: NOTES.A4, duration: 0.5 },
  { note: NOTES.A4, duration: 0.5 },
  { note: NOTES.G4, duration: 1.0 },
  { note: NOTES.D4, duration: 0.5 },
  { note: NOTES.E4, duration: 0.5 },
  { note: NOTES.F4, duration: 1.0 },
  { note: NOTES.D4, duration: 0.5 },
  { note: NOTES.F4, duration: 0.5 },
  { note: NOTES.B4, duration: 0.5 },
  { note: NOTES.A4, duration: 0.5 },
  { note: NOTES.G4, duration: 1.0 },
  { note: NOTES.C5, duration: 1.5 },
];

const WHATSAPP_NUMBER = "5521983711103";

export default function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [particles, setParticles] = useState<Particula[]>([]);
  const [isHoveringCarousel, setIsHoveringCarousel] = useState(false);

  const [formData, setFormData] = useState<FormDataState>({
    name: "",
    phone: "",
    guests: "1",
    notes: "",
  });

  // Audio Ref & Web Audio Synthesizer State
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const timeoutIdRef = useRef<number | null>(null);

  // Imagens da galeria
  const galleryImages = [
    {
      url: "https://i.ibb.co/sJvB0DYP/carrosel2.jpg",
      caption: "Cercada de carinho, sorrisos e descobertas",
    },
    {
      url: "https://i.ibb.co/nNH8njc5/carrosel1.jpg",
      caption: "Muita fofura e momentos inesquecíveis",
    },
  ];

  const playMusicBoxNote = (
    audioCtx: AudioContext,
    freq: number,
    duration: number,
  ) => {
    if (freq === 0) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 1.3);
  };

  const playMelodyLoop = (index = 0) => {
    if (!isPlayingRef.current) return;

    if (!audioCtxRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }

    const audioCtx = audioCtxRef.current;
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const noteObj = LULLABY_MELODY[index % LULLABY_MELODY.length];
    playMusicBoxNote(audioCtx, noteObj.note, noteObj.duration);

    const nextIndex = (index + 1) % LULLABY_MELODY.length;
    const stepDelay = noteObj.duration * 750;

    timeoutIdRef.current = window.setTimeout(() => {
      playMelodyLoop(nextIndex);
    }, stepDelay);
  };

  const stopMusicBox = () => {
    isPlayingRef.current = false;
    if (timeoutIdRef.current !== null) {
      clearTimeout(timeoutIdRef.current);
      timeoutIdRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "running") {
      audioCtxRef.current.suspend();
    }
  };

  useEffect(() => {
    return () => {
      stopMusicBox();
    };
  }, []);

  useEffect(() => {
    const styleId = "convite-aurora-styles";
    if (!document.getElementById(styleId)) {
      const styleTag = document.createElement("style");
      styleTag.id = styleId;
      styleTag.innerHTML = `
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Poppins:wght@300;400;500;600&display=swap');
        
        .font-royal-title {
          font-family: 'Great Vibes', cursive;
        }
        .font-serif-luxury {
          font-family: 'Playfair Display', serif;
        }
        .font-sans-clean {
          font-family: 'Poppins', sans-serif;
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(-3deg); }
        }
        @keyframes sparkle-glow {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes pulse-gold {
          0%, 100% { box-shadow: 0 0 15px rgba(212, 175, 55, 0.2); }
          50% { box-shadow: 0 0 25px rgba(212, 175, 55, 0.5); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 5s ease-in-out infinite;
        }
        .animate-sparkle {
          animation: sparkle-glow 3s ease-in-out infinite;
        }
        .animate-pulse-gold {
          animation: pulse-gold 3s ease-in-out infinite;
        }
        
        .shimmer-gold-text {
          background: linear-gradient(90deg, #b38f2d, #f3e5ab, #d4af37, #f3e5ab, #b38f2d);
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: shimmer 6s linear infinite;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #FDEAF1;
        }
        ::-webkit-scrollbar-thumb {
          background: #D4AF37;
          border-radius: 10px;
        }
      `;
      document.head.appendChild(styleTag);
    }
  }, []);

  useEffect(() => {
    const generatedParticles: Particula[] = Array.from({ length: 40 }).map(
      (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 5 + 2,
        delay: `${Math.random() * 5}s`,
        duration: `${Math.random() * 6 + 4}s`,
      }),
    );
    setParticles(generatedParticles);
  }, []);

  useEffect(() => {
    const targetDate = new Date("2026-08-23T14:00:00-03:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isHoveringCarousel) return;

    const timer = setInterval(() => {
      setActiveImageIndex((prev) =>
        prev === galleryImages.length - 1 ? 0 : prev + 1,
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [isHoveringCarousel, galleryImages.length]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleAudio = () => {
    if (audioPlaying) {
      stopMusicBox();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setAudioPlaying(false);
    } else {
      isPlayingRef.current = true;
      setAudioPlaying(true);

      if (
        audioRef.current &&
        audioRef.current.src &&
        !audioRef.current.src.includes("undefined")
      ) {
        audioRef.current
          .play()
          .then(() => {
            // Audio element loaded successfully
          })
          .catch(() => {
            playMelodyLoop(0);
          });
      } else {
        playMelodyLoop(0);
      }
    }
  };

  const handleCalendarIntegration = () => {
    const title = "Aniversário de 1 ano da Aurora 👑";
    const description =
      "Você foi convidado para celebrar o primeiro aninho da nossa princesa Aurora!";
    const location = "Estrada do Camorim, 173 - Salão Gourmet";
    const startDate = "20260823T140000";
    const endDate = "20260823T200000";

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      `DTSTART:${startDate}`,
      `DTEND:${endDate}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\n");

    const winOpera = (window as unknown as { opera?: string }).opera;
    const userAgent = navigator.userAgent || navigator.vendor || winOpera || "";

    if (
      /iPad|iPhone|iPod/.test(userAgent) &&
      !(window as unknown as { MSStream?: unknown }).MSStream
    ) {
      const blob = new Blob([icsContent], {
        type: "text/calendar;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Aniversario_Aurora.ics");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (/Android/.test(userAgent)) {
      const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(location)}`;
      window.open(googleCalendarUrl, "_blank");
    } else {
      const blob = new Blob([icsContent], {
        type: "text/calendar;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Aniversario_Aurora.ics");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleRsvpSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const message = `Olá!\n\nGostaria de confirmar minha presença na festa de 1 aninho da princesa Aurora. 👑💖\n\n*Meu nome é:* ${formData.name}\n*Quantidade de convidados:* ${formData.guests}\n${formData.phone ? `*Telefone:* ${formData.phone}\n` : ""}${formData.notes ? `*Observações:* ${formData.notes}\n` : ""}\nEstamos muito felizes em participar desse momento tão especial!\nAté o grande dia! 🩷`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;

    setRsvpSubmitted(true);
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 800);
  };

  const nextImage = () => {
    setActiveImageIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1,
    );
  };

  return (
    <div className="min-h-screen bg-[#FDEAF1] bg-opacity-40 text-gray-700 font-sans-clean relative overflow-x-hidden selection:bg-[#D4AF37]/20 selection:text-[#b38f2d]">
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=music-box-lullaby-111832.mp3"
        loop
      />

      {audioPlaying && (
        <div className="fixed top-20 right-6 z-50 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-yellow-300 shadow-lg flex items-center space-x-2 animate-pulse">
          <Sparkles className="w-4 h-4 text-[#D4AF37] animate-spin" />
          <span className="text-xs font-serif-luxury font-semibold text-[#b38f2d]">
            ♪ Caixinha de Música Real Tocando...
          </span>
        </div>
      )}

      {/* Particle background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/60" />

        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-yellow-200 animate-sparkle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
              boxShadow: "0 0 8px #f3e5ab",
            }}
          />
        ))}

        <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-100/50 blur-3xl" />
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-yellow-50/40 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 max-w-5xl mx-auto px-6 pt-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#b38f2d]/80 font-medium">
          <Sparkles
            className="w-3.5 h-3.5 text-[#D4AF37] animate-spin"
            style={{ animationDuration: "6s" }}
          />
          <span>Convite Real Especial</span>
        </div>

        <button
          onClick={toggleAudio}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full border shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 group cursor-pointer ${
            audioPlaying
              ? "bg-gradient-to-r from-yellow-50 to-pink-50 border-[#D4AF37] text-[#b38f2d]"
              : "bg-white/70 backdrop-blur-md border-pink-200/50"
          }`}
        >
          {audioPlaying ? (
            <>
              <Volume2 className="w-4 h-4 text-[#D4AF37] animate-bounce" />
              <span className="text-xs font-medium text-[#b38f2d]">
                Pausar Melodia
              </span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-gray-400 group-hover:text-[#D4AF37]" />
              <span className="text-xs font-medium text-gray-500 group-hover:text-[#b38f2d]">
                Ouvir Música
              </span>
            </>
          )}
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pt-12 pb-16 text-center">
        <div className="inline-flex justify-center items-center mb-6 relative">
          <div className="absolute -inset-4 rounded-full bg-[#D4AF37]/5 blur-md animate-pulse" />
          <svg
            className="w-16 h-16 text-[#D4AF37] animate-float-slow drop-shadow-md"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M2 18h20v2H2zm2-2h16l-1.5-6-3.5 4-3-7-3 7-3.5-4z" />
          </svg>
        </div>

        <p className="text-[#b38f2d] font-serif-luxury text-sm tracking-[0.3em] uppercase mb-2">
          Sua Realeza
        </p>

        <h1 className="text-7xl md:text-9xl font-royal-title text-[#b38f2d] shimmer-gold-text mb-4 drop-shadow-sm select-none">
          Aurora
        </h1>

        <p className="text-lg md:text-xl font-serif-luxury italic text-gray-600 max-w-xl mx-auto mb-10 leading-relaxed">
          "Nossa pequena princesa está completando seu primeiro aninho de vida"
        </p>

        <div className="relative max-w-md mx-auto mb-12 px-4">
          <div className="absolute -top-6 -left-6 w-16 h-16 border-t-2 border-l-2 border-[#D4AF37]/40 rounded-tl-3xl pointer-events-none" />
          <div className="absolute -bottom-6 -right-6 w-16 h-16 border-b-2 border-r-2 border-[#D4AF37]/40 rounded-br-3xl pointer-events-none" />

          <div className="relative rounded-t-[160px] rounded-b-3xl overflow-hidden border-4 border-double border-[#D4AF37] p-2 bg-white shadow-2xl animate-float-medium">
            <div className="rounded-t-[148px] rounded-b-2xl overflow-hidden aspect-[3/4] bg-gradient-to-tr from-pink-50 to-white relative">
              <img
                src="https://i.ibb.co/nsPDV0HR/painel.png"
                alt="Princesa Aurora"
                className="w-full h-full object-cover object-top transform scale-105 hover:scale-110 transition-transform duration-1000 ease-out"
                loading="eager"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 shadow-inner rounded-t-[148px]" />
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white/60 to-transparent" />
            </div>
          </div>

          <div
            className="absolute -bottom-4 -right-2 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#5c4613] font-serif-luxury font-bold text-sm tracking-wider w-16 h-16 rounded-full flex flex-col justify-center items-center shadow-lg border-2 border-white animate-bounce"
            style={{ animationDuration: "4s" }}
          >
            <span>1º</span>
            <span className="text-[10px] uppercase">Ano</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
          <a
            href="#confirmar"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#f5e49e] to-[#D4AF37] text-white font-medium text-sm tracking-widest uppercase shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[102%] border border-white/20 hover:border-[#D4AF37] active:scale-95 text-center flex items-center justify-center space-x-2"
          >
            <Check className="w-4 h-4 text-white" />
            <span>Confirmar Presença</span>
          </a>
          <a
            href="#localizacao"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/80 backdrop-blur-md text-[#b38f2d] border border-pink-200 hover:border-[#D4AF37]/50 font-medium text-sm tracking-widest uppercase shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[102%] active:scale-95 text-center flex items-center justify-center space-x-2"
          >
            <MapPin className="w-4 h-4 text-[#D4AF37]" />
            <span>Ver Localização</span>
          </a>
        </div>
      </section>

      <section className="relative z-10 bg-white/60 backdrop-blur-lg border-y border-pink-100 py-12 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#b38f2d] font-semibold mb-4 flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-[#D4AF37]" />
            Faltam apenas
          </p>

          <div className="grid grid-cols-4 gap-3 md:gap-6 max-w-xl mx-auto mb-4">
            <div className="bg-white/80 rounded-2xl p-4 border border-pink-100 shadow-sm hover:scale-105 transition-transform duration-300">
              <span className="block text-3xl md:text-5xl font-serif-luxury font-bold text-[#b38f2d]">
                {String(timeLeft.days).padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-gray-400 font-medium">
                Dias
              </span>
            </div>

            <div className="bg-white/80 rounded-2xl p-4 border border-pink-100 shadow-sm hover:scale-105 transition-transform duration-300">
              <span className="block text-3xl md:text-5xl font-serif-luxury font-bold text-[#b38f2d]">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-gray-400 font-medium">
                Horas
              </span>
            </div>

            <div className="bg-white/80 rounded-2xl p-4 border border-pink-100 shadow-sm hover:scale-105 transition-transform duration-300">
              <span className="block text-3xl md:text-5xl font-serif-luxury font-bold text-[#b38f2d]">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-gray-400 font-medium">
                Minutos
              </span>
            </div>

            <div className="bg-white/80 rounded-2xl p-4 border border-pink-100 shadow-sm hover:scale-105 transition-transform duration-300">
              <span className="block text-3xl md:text-5xl font-serif-luxury font-bold text-[#b38f2d] text-pink-500">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-gray-400 font-medium">
                Segundos
              </span>
            </div>
          </div>

          <p className="text-sm italic text-gray-500 font-serif-luxury">
            Até o grande dia especial
          </p>
        </div>
      </section>

      <section className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Heart className="w-8 h-8 text-pink-300 fill-pink-50" />
        </div>

        <div className="bg-white/40 border border-white/60 rounded-3xl p-8 md:p-12 shadow-md relative backdrop-blur-md">
          <div className="absolute top-4 left-4 text-[#D4AF37]/30">🌸</div>
          <div className="absolute bottom-4 right-4 text-[#D4AF37]/30">🌸</div>

          <p className="text-gray-600 leading-relaxed font-serif-luxury text-base md:text-lg italic space-y-4">
            “Há um ano Deus nos presenteou com o maior amor das nossas vidas.
            Nossa pequena princesa cresceu cercada de carinho, descobertas,
            sorrisos e muito amor. Agora chegou o momento de celebrar seu
            primeiro aninho. Será uma alegria imensa compartilhar esse dia tão
            especial com pessoas que fazem parte da nossa história. Esperamos
            você para viver esse momento inesquecível conosco.”
          </p>
        </div>
      </section>

      {/* Data e Localização */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/80 rounded-3xl p-8 border border-pink-100 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#FDEAF1]/60 rounded-full group-hover:scale-110 transition-transform duration-500" />

            <div className="flex items-center space-x-4 mb-6 relative">
              <div className="p-3.5 bg-pink-100/50 rounded-2xl border border-pink-200/40 text-[#b38f2d]">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-gray-400">
                  Quando
                </span>
                <h3 className="text-lg font-serif-luxury font-bold text-gray-800">
                  Dia Especial
                </h3>
              </div>
            </div>

            <div className="space-y-3 mb-6 relative">
              <p className="text-2xl font-serif-luxury font-bold text-gray-800">
                23 de Agosto de 2026
              </p>
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-medium">A partir das 14:00h</span>
              </div>
            </div>

            <button
              onClick={handleCalendarIntegration}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#e7cc6d] text-white font-medium text-xs tracking-wider uppercase shadow-sm hover:shadow-md hover:scale-[101%] active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span>Adicionar à Agenda</span>
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-2 italic">
              Compatível com iPhone, Android e Google Calendar
            </p>
          </div>

          <div
            id="localizacao"
            className="bg-white/80 rounded-3xl p-8 border border-pink-100 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group"
          >
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-yellow-50/60 rounded-full group-hover:scale-110 transition-transform duration-500" />

            <div className="flex items-center space-x-4 mb-6 relative">
              <div className="p-3.5 bg-yellow-50 rounded-2xl border border-yellow-200/40 text-[#b38f2d]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-gray-400">
                  Onde
                </span>
                <h3 className="text-lg font-serif-luxury font-bold text-gray-800">
                  O Castelo da Festa
                </h3>
              </div>
            </div>

            <div className="space-y-2 mb-6 relative">
              <p className="text-lg font-serif-luxury font-bold text-gray-800">
                Salão Gourmet
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Estrada do Camorim, 173
                <br />
                Camorim, Rio de Janeiro - RJ
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Estrada+do+Camorim+173+Sal%C3%A3o+Gourmet"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-2xl bg-white text-[#b38f2d] border border-pink-200 hover:border-[#D4AF37]/50 font-medium text-xs tracking-wider uppercase shadow-sm hover:shadow-md hover:scale-[101%] active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Compass className="w-4 h-4 text-[#D4AF37]" />
              <span>Como Chegar (Google Maps)</span>
            </a>
            <p className="text-[10px] text-gray-400 text-center mt-2 italic">
              Toque para abrir rota GPS instantaneamente
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-white/85 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-pink-100 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#D4AF37] via-pink-300 to-[#D4AF37]" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex p-3 bg-pink-100/60 rounded-2xl text-[#b38f2d] mb-4 shadow-sm">
              <Gift className="w-7 h-7" />
            </div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#b38f2d] font-semibold mb-2">
              Com Carinho
            </p>
            <h2 className="text-2xl md:text-3xl font-serif-luxury font-bold text-gray-800 leading-snug">
              Sugestões de Mimos & Presentes
            </h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto mt-3 mb-4" />
            <p className="text-sm md:text-base font-serif-luxury italic text-gray-600 leading-relaxed">
              "Lembrando que sua presença é o nosso maior presente! Mas caso
              você queira me mimar com alguma lembrancinha, preparei essas dicas
              importantes:"
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-pink-50/50 to-white p-6 rounded-2xl border border-pink-100 hover:border-[#D4AF37]/40 transition-all duration-300 hover:shadow-md flex items-start space-x-4">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-pink-100 text-[#b38f2d] shrink-0">
                <Shirt className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-gray-800 text-base mb-1">
                  Roupas & Lookinhos
                </h4>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  Estou crescendo bem rápido! Meu tamanho atual de roupinha para
                  passear bem linda é{" "}
                  <strong className="text-[#b38f2d]">1 a 2 anos</strong>.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-50/50 to-white p-6 rounded-2xl border border-pink-100 hover:border-[#D4AF37]/40 transition-all duration-300 hover:shadow-md flex items-start space-x-4">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-pink-100 text-[#b38f2d] shrink-0">
                <Smile className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-gray-800 text-base mb-1">
                  Brinquedos Educativos
                </h4>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  Amo ursinhos fofinhos e brinquedos educativos com sons e luzes
                  (tipo o telefone do meu pai e da minha mãe! 📱). Se tiver algo
                  tão divertido quanto, vou amar!
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-50/50 to-white p-6 rounded-2xl border border-pink-100 hover:border-[#D4AF37]/40 transition-all duration-300 hover:shadow-md flex items-start space-x-4">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-pink-100 text-[#b38f2d] shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-gray-800 text-base mb-1">
                  Perfumaria & Cheirinhos
                </h4>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  Eu amo ficar muito cheirosinha, hidratada e perfumada para
                  distribuir muitos abraços e beijinhos no meu dia! ✨
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-50/50 to-white p-6 rounded-2xl border border-pink-100 hover:border-[#D4AF37]/40 transition-all duration-300 hover:shadow-md flex items-start space-x-4">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-pink-100 text-[#b38f2d] shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-gray-800 text-base mb-1">
                  Segredinho da Princesa
                </h4>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  Piu, piu... já contei que amo pegar os carregadores dos meus
                  pais? 🔌 (Brincadeirinha! Prometo deixar os cabos em paz no
                  grande dia! 😄)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-20">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#b38f2d] font-semibold mb-2">
            Álbum Real
          </p>
          <h2 className="text-3xl md:text-4xl font-serif-luxury font-bold text-gray-800">
            Momentos da Aurora
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto mt-4" />
        </div>

        <div
          className="relative max-w-2xl mx-auto"
          onMouseEnter={() => setIsHoveringCarousel(true)}
          onMouseLeave={() => setIsHoveringCarousel(false)}
        >
          <div className="overflow-hidden rounded-3xl border-4 border-white shadow-2xl bg-white aspect-[4/5] relative group">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  activeImageIndex === idx
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover transform scale-100 hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 text-white pt-16">
                  <p className="text-sm md:text-base font-serif-luxury italic text-white/95 text-center">
                    {img.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg border border-pink-100 hover:bg-[#D4AF37] hover:text-white text-gray-700 transition-all duration-300 active:scale-90 cursor-pointer"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg border border-pink-100 hover:bg-[#D4AF37] hover:text-white text-gray-700 transition-all duration-300 active:scale-90 cursor-pointer"
            aria-label="Próxima"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="flex justify-center space-x-2 mt-4 z-20 relative">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveImageIndex(index)}
                aria-label={`Ir para a foto ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeImageIndex === index
                    ? "bg-[#D4AF37] w-8"
                    : "bg-pink-200 w-2.5"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="confirmar"
        className="relative z-10 max-w-xl mx-auto px-6 pb-24"
      >
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-pink-100 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#D4AF37] via-pink-300 to-[#D4AF37]" />

          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif-luxury font-bold text-gray-800">
              Confirmar Presença
            </h2>
            <p className="text-xs text-gray-500 mt-2">
              Por favor, confirme até o dia 15 de Agosto para organizarmos tudo
              com carinho.
            </p>
          </div>

          {rsvpSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto border border-green-200">
                <Check className="w-8 h-8 text-green-500 animate-bounce" />
              </div>
              <h3 className="text-lg font-serif-luxury font-bold text-gray-800">
                Confirmação Iniciada!
              </h3>
              <p className="text-sm text-gray-500 max-w-xs mx-auto">
                Você está sendo redirecionado para o WhatsApp para validar sua
                presença de forma segura.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRsvpSubmit} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-2xl bg-pink-50/30 border border-pink-100 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all duration-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                  Telefone (Opcional)
                </label>
                <input
                  type="tel"
                  placeholder="(21) 99999-9999"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-2xl bg-pink-50/30 border border-pink-100 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all duration-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                  Quantidade de Pessoas
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) =>
                    setFormData({ ...formData, guests: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-2xl bg-pink-50/30 border border-pink-100 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all duration-300 text-sm text-gray-700"
                >
                  <option value="1">Apenas eu (1 pessoa)</option>
                  <option value="2">2 pessoas</option>
                  <option value="3">3 pessoas</option>
                  <option value="4">4 pessoas</option>
                  <option value="5">5 pessoas ou mais</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                  Observações / Restrição Alimentar
                </label>
                <textarea
                  rows={3}
                  placeholder="Escreva aqui se houver alguma mensagem de carinho ou observação."
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-2xl bg-pink-50/30 border border-pink-100 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all duration-300 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#ecd584] to-[#D4AF37] text-white font-semibold text-sm tracking-widest uppercase shadow-md hover:shadow-xl hover:scale-[101%] active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Confirmar Presença por WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="relative z-10 bg-white/40 border-t border-pink-100/50 py-12 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          <p className="font-royal-title text-4xl text-[#b38f2d]">Aurora</p>
          <p className="text-[11px] uppercase tracking-[0.3em] text-gray-400">
            Primeiro Aninho • 2026
          </p>

          <p className="text-[10px] text-gray-400 flex gap-2 items-center justify-center font-light">
            Desenvolvido com carinho por Mamãe e Papai{" "}
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 inline" />
            .
          </p>
        </div>
      </footer>

      {/* Floating action buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-pink-100 text-[#b38f2d] hover:bg-pink-50 transition-all duration-300 animate-fade-in hover:scale-110 cursor-pointer"
            title="Voltar ao topo"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        <a
          href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border border-white/20 animate-bounce"
          style={{ animationDuration: "3s" }}
          title="Falar no WhatsApp"
        >
          <Phone className="w-5 h-5 fill-current" />
        </a>
      </div>
    </div>
  );
}
