import React, { useState, useEffect, useRef } from "react";
import {
  Heart,
  MapPin,
  Clock,
  Calendar,
  AlertCircle,
  HeartCrack,
} from "lucide-react";
import emailjs from "@emailjs/browser";

export default function DateProposal() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isNoHovered, setIsNoHovered] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [showRejection, setShowRejection] = useState(false);
  const [isPressingSecret, setIsPressingSecret] = useState(false);

  const pressTimer = useRef(null);
  const buttonContainerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    emailjs.init("sx2QCZ0DeY2VW33Sj");
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (showResult || isSending || showRejection) return;

      const container = buttonContainerRef.current;
      if (!container) return;

      const noButton = container.querySelector("button:last-child");
      if (!noButton) return;

      const buttonRect = noButton.getBoundingClientRect();
      const buttonCenterX = buttonRect.left + buttonRect.width / 2;
      const buttonCenterY = buttonRect.top + buttonRect.height / 2;

      const distance = Math.sqrt(
        Math.pow(e.clientX - buttonCenterX, 2) +
          Math.pow(e.clientY - buttonCenterY, 2)
      );

      const dangerZoneRadius = 100;

      if (distance < dangerZoneRadius) {
        moveNoButton();
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [showResult, isSending, showRejection]);

  const dateOptions = [
    {
      id: 1,
      place: "Watch Movie",
      time: "15:00 - 18:00 WIB",
      activity: "Nonton Jutopia 2.",
    },
    {
      id: 2,
      place: "Hangout at Blok M",
      time: "16:00 - 19:00 WIB",
      activity: "Keliling Blok M",
    },
    {
      id: 3,
      place: "Dinner",
      time: "18:30 - 21:00 WIB",
      activity: "Seafood or Sushi?",
    },
  ];

  const moveNoButton = () => {
    const container = buttonContainerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const maxX = containerRect.width / 2;
    const maxY = containerRect.height / 2;

    const randomX = Math.random() * 2 * maxX - maxX;
    const randomY = Math.random() * 2 * maxY - maxY;

    setNoButtonPos({
      x: randomX,
      y: randomY,
    });
    setIsNoHovered(true);
    setTimeout(() => setIsNoHovered(false), 100);
  };

  const handleRadio = (id) => {
    setSelectedPlace(id);
    setShowWarning(false);
  };

  const handleYes = async () => {
    if (!selectedPlace) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000);
      return;
    }

    setIsSending(true);

    try {
      const selectedDetail = dateOptions.find(
        (opt) => opt.id === selectedPlace
      );

      const placesText = `${selectedDetail.place}\nWaktu: ${selectedDetail.time}\n${selectedDetail.activity}`;

      const templateParams = {
        date: "Minggu, 14 Desember 2025",
        places: placesText,
        message: "1 tempat dipilih",
        to_email: "akbar15kece@gmail.com",
      };

      await emailjs.send("service_kplc39e", "template_7cljuxr", templateParams);

      setShowResult(true);
    } catch (error) {
      console.error("Error sending:", error);
      alert("error coba lagii yaaa");
    } finally {
      setIsSending(false);
    }
  };

  // SECRET: Long press pada tombol MAUUKKK untuk menolak
  const handleSecretPressStart = () => {
    setIsPressingSecret(true);
    pressTimer.current = setTimeout(() => {
      setShowRejection(true);
    }, 1500); // 3 detik untuk reject
  };

  const handleSecretPressEnd = () => {
    setIsPressingSecret(false);
    clearTimeout(pressTimer.current);
  };

  const selectedDetail = dateOptions.find((opt) => opt.id === selectedPlace);

  // Tampilkan halaman penolakan rahasia
  if (showRejection) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
        {/* Falling tears animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute text-xl sm:text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animation: `fall ${2 + Math.random() * 3}s ease-in infinite`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            >
              💧
            </div>
          ))}
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 w-full max-w-2xl animate-[slideIn_0.5s_ease-out] relative mx-2 sm:mx-4">
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-3xl sm:text-4xl text-blue-200 opacity-20">
            💔
          </div>
          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-3xl sm:text-4xl text-gray-200 opacity-20">
            😢
          </div>

          <div className="text-center mb-6 sm:mb-8">
            <div className="relative inline-block mb-4">
              {/* Ganti dengan HeartCrack icon */}
              <HeartCrack className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 text-blue-400 mx-auto animate-pulse" />
              <div className="absolute inset-0 flex justify-center items-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-blue-200 rounded-full opacity-20 animate-ping"></div>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-600 to-blue-600 bg-clip-text text-transparent mb-3 sm:mb-4">
              Oh, Baiklah...
            </h2>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg px-4 mb-4">
              Proposal ini ditolak dengan cara yang...{" "}
              <span className="italic">rahasia</span>.
            </p>

            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto"></div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 via-slate-50 to-gray-50 p-5 sm:p-6 rounded-xl border border-blue-200 shadow-sm mb-5 sm:mb-6">
            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
              <strong className="text-gray-800">Gapapaa.</strong>
              <br />
              <span className="text-gray-600">
                Maybe it's just not our time yet, but I’ll try again some other
                day.
                <br />
                Thanks for the respond, I guess this is the path that feels
                right for you now..
              </span>
            </p>
          </div>

          <div className="text-center">
            <p className="text-xs sm:text-sm text-gray-400 italic">
              "Kadang tidak apa-apa untuk mengatakan tidak..."
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
        {/* Confetti effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute text-xl sm:text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animation: `fall ${2 + Math.random() * 3}s ease-in infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              {["💝", "💕", "✨", "🌸", "💖"][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 w-full max-w-2xl animate-[slideIn_0.5s_ease-out] relative mx-2 sm:mx-4">
          <div className="absolute top-2 right-2 sm:top-4 sm:right-4 text-2xl sm:text-4xl text-rose-200 opacity-30">
            ✦
          </div>
          <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-2xl sm:text-4xl text-purple-200 opacity-30">
            ✦
          </div>

          <div className="text-center mb-4 sm:mb-6">
            <div className="relative inline-block">
              <Heart className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-rose-500 mx-auto mb-3 sm:mb-4 animate-pulse" />
              <div className="absolute inset-0 flex justify-center items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-rose-200 rounded-full opacity-20 animate-ping"></div>
              </div>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-2">
              <b>OKKEIII UDAA!</b>
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base px-2">
              <b>pilihan baguss, ditunggu pada harinyaa.</b>
            </p>
          </div>

          <div className="mb-4 sm:mb-6">
            <div className="bg-gradient-to-r from-rose-50 via-pink-50 to-purple-50 p-3 sm:p-4 rounded-xl border border-rose-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">
                Pilihan Kamu:
              </h3>
              <div className="flex items-center gap-2 text-gray-700 mb-1">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-rose-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-base">
                  {selectedDetail.place}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 mb-1">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-base">
                  {selectedDetail.time}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 ml-5 sm:ml-6">
                {selectedDetail.activity}
              </p>
            </div>
          </div>

          <div className="text-center bg-gradient-to-r from-green-50 to-emerald-50 p-3 sm:p-4 rounded-xl border border-green-200 shadow-sm">
            <p className="text-xs sm:text-sm text-gray-700">
              <strong>✓ Berhasil!</strong>
              <br />
              <b>udah kekirim makasii yaaahhh</b>
            </p>
          </div>
        </div>

        <style jsx>{`
          @keyframes fall {
            to {
              transform: translateY(100vh) rotate(360deg);
              opacity: 0;
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-hidden relative">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${20 + Math.random() * 30}px`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Falling flowers and hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={`fall-${i}`}
            className="absolute text-base sm:text-xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-20px`,
              animation: `fall ${3 + Math.random() * 4}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: 0.4,
            }}
          >
            {["💕", "🌸", "🌺", "💖", "🌷"][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      <div
        className={`bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 w-full max-w-3xl transition-all duration-700 relative mx-2 sm:mx-4 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Subtle corner decorations */}
        <div className="absolute top-2 right-2 sm:top-4 sm:right-4 text-2xl sm:text-4xl text-pink-200 opacity-30">
          ✦
        </div>
        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-2xl sm:text-4xl text-purple-200 opacity-30">
          ✦
        </div>

        {/* Header responsif */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8">
          <div className="flex justify-center mb-3 sm:mb-4 relative">
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-rose-500 animate-pulse" />
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-rose-200 rounded-full opacity-20 animate-ping"></div>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-2 sm:mb-3 animate-[fadeIn_1s_ease-in] px-2">
            Hai, Adinda Shabirah Putri.
          </h1>

          <div className="px-2">
            <p className="text-gray-600 max-w-xl mx-auto text-xs sm:text-sm md:text-base mb-3 sm:mb-4">
              Saya hendak mengajukan sebuah proposal kegiatan, oleh karena itu,
              saya membutuhkan persetujuan dari adindaa.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-600 mb-2 sm:mb-3">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-500 flex-shrink-0" />
            <span className="font-medium text-xs sm:text-sm md:text-base">
              Minggu, 14 Desember 2025
            </span>
          </div>

          <p className="text-gray-600 max-w-xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            <b>
              Mengetahui bahwa Anda telah melalui minggu-minggu yang cukup
              melelahkan— mulai dari ulangan, remedial, hingga persiapan
              penampilan untuk classmeet pada Senin, 15 Desember 2025—saya ingin
              mengajak Adinda Shabirah untuk beristirahat sejenak dan
              menghabiskan waktu bersama sebagai bentuk apresiasi atas kerja
              keras Anda. Saya telah menyiapkan beberapa rencana kegiatan yang
              dapat kita lakukan bersama. Silakan pilih rencana yang paling
              menarik bagi Anda.
            </b>
          </p>
        </div>

        {/* Warning notification */}
        {showWarning && (
          <div className="mb-4 sm:mb-6 animate-[shake_0.5s_ease-in-out]">
            <div className="bg-rose-50 border-l-4 border-rose-400 p-3 sm:p-4 rounded-lg flex items-start gap-2 sm:gap-3">
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-rose-800 font-semibold text-xs sm:text-sm">
                  Pilih salah satu ya! 💕
                </p>
                <p className="text-rose-600 text-xs sm:text-sm">
                  Kamu harus memilih minimal 1 rencana kegiatan.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Date Options responsif */}
        <div className="mb-4 sm:mb-6 md:mb-8 space-y-2 sm:space-y-3">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 px-1">
            <b>Pilih Salah Satu Rencana Kegiatan:</b>
          </h2>

          {dateOptions.map((option, idx) => (
            <label
              key={option.id}
              className={`flex items-start gap-2 sm:gap-3 md:gap-4 p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-[1.01] sm:hover:scale-[1.02] hover:shadow-lg ${
                selectedPlace === option.id
                  ? "border-rose-400 bg-gradient-to-r from-rose-50 via-pink-50 to-purple-50 shadow-lg ring-2 ring-rose-200"
                  : "border-gray-200 bg-white hover:border-rose-200 hover:bg-rose-50/30"
              }`}
              style={{
                animation: `slideInRight 0.5s ease-out ${idx * 0.1}s both`,
              }}
            >
              <input
                type="radio"
                name="dateOption"
                checked={selectedPlace === option.id}
                onChange={() => handleRadio(option.id)}
                className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 sm:mt-1 accent-rose-500 cursor-pointer transition-transform hover:scale-110 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-rose-500 flex-shrink-0" />
                  <h3 className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">
                    {option.place}
                  </h3>
                </div>
                <div className="flex items-center gap-1 sm:gap-2 text-gray-600 mb-0.5 sm:mb-1">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">{option.time}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 ml-4 sm:ml-5 md:ml-6">
                  {option.activity}
                </p>
              </div>
            </label>
          ))}
        </div>

        {/* Buttons responsif */}
        <div
          ref={buttonContainerRef}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center relative min-h-[140px] sm:min-h-[100px]"
        >
          {/* SECRET BUTTON: Long press tombol MAUUKKK untuk menolak */}
          <button
            onClick={handleYes}
            onMouseDown={handleSecretPressStart}
            onMouseUp={handleSecretPressEnd}
            onMouseLeave={handleSecretPressEnd}
            onTouchStart={handleSecretPressStart}
            onTouchEnd={handleSecretPressEnd}
            disabled={isSending}
            className={`w-full sm:w-auto px-6 py-2.5 sm:px-8 sm:py-3 md:py-4 bg-gradient-to-r from-rose-500 to-purple-500 text-white rounded-full font-semibold text-sm sm:text-base md:text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:from-rose-600 hover:to-purple-600 relative overflow-hidden z-10 ${
              isSending ? "opacity-50 cursor-not-allowed" : ""
            }`}
            style={{
              opacity: isPressingSecret ? 0.6 : 1,
              transition: "opacity 0.3s",
            }}
          >
            <span className="relative z-10">
              {isSending ? "⏳ Mengirim..." : <b>MAUUKKK </b>}
            </span>
            <div className="absolute inset-0 bg-white opacity-0 hover:opacity-20 transition-opacity"></div>
          </button>

          <button
            disabled={isSending}
            className={`w-auto px-4 py-1.5 sm:px-6 sm:py-2 md:px-8 md:py-4 bg-gray-300 text-gray-700 rounded-full font-semibold text-xs sm:text-sm md:text-lg shadow-lg transition-all duration-100 absolute sm:relative top-16 sm:top-auto ${
              isNoHovered ? "scale-90" : "hover:scale-105"
            }`}
            style={{
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            <b>ENGGA.</b>
          </button>
        </div>

        {/* Footer Note responsif dengan hint */}
        <div className="mt-4 sm:mt-6 md:mt-8 text-center">
          <p className="text-xs sm:text-sm text-gray-500 italic">
            <b>
              Selamat mencoba. "Jangan terlalu cepat menjawab YA", coba tahan
              dulu sapaannya, siapa tahu ada jalan lain."
            </b>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.4;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-10px);
          }
          75% {
            transform: translateX(10px);
          }
        }
      `}</style>
    </div>
  );
}
