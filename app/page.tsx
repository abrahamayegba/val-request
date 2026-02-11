"use client";

import { useState, useEffect, useRef } from "react";
import { Heart } from "lucide-react";

interface FloatingItem {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  emoji: string;
}

interface BalloonItem {
  id: number;
  left: number;
  delay: number;
  duration: number;
  emoji: string;
}

interface ConfettiItem {
  id: number;
  left: number;
  delay: number;
  color: string;
}

export default function Home() {
  const [showCelebration, setShowCelebration] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [floatingHearts, setFloatingHearts] = useState<FloatingItem[]>([]);
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [confetti, setConfetti] = useState<ConfettiItem[]>([]);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const [shouldMoveButton, setShouldMoveButton] = useState(false);

  useEffect(() => {
    const hearts: FloatingItem[] = [...Array(20)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 5,
      size: 1 + Math.random() * 1.5,
      emoji: ["💕", "🎀", "✨"][Math.floor(Math.random() * 3)],
    }));
    setFloatingHearts(hearts);

    const balloonItems: BalloonItem[] = [...Array(15)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
      emoji: ["🎈", "💖", "💕", "✨", "🎀"][Math.floor(Math.random() * 5)],
    }));
    setBalloons(balloonItems);

    const confettiItems: ConfettiItem[] = [...Array(50)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      color: ["#ff69b4", "#ff1493", "#ff85c1", "#ffc0cb", "#ff6b9d"][
        Math.floor(Math.random() * 5)
      ],
    }));
    setConfetti(confettiItems);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (showCelebration || !noButtonRef.current) return;

      const button = noButtonRef.current;
      const rect = button.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(e.clientX - buttonCenterX, 2) +
          Math.pow(e.clientY - buttonCenterY, 2),
      );

      if (distance < 150) {
        const angle = Math.atan2(
          buttonCenterY - e.clientY,
          buttonCenterX - e.clientX,
        );

        const moveDistance = 100;
        const potentialX = buttonCenterX + Math.cos(angle) * moveDistance;
        const potentialY = buttonCenterY + Math.sin(angle) * moveDistance;

        // Constrain within viewport with padding
        const padding = 20;
        const maxX = window.innerWidth - rect.width / 2 - padding;
        const maxY = window.innerHeight - rect.height / 2 - padding;
        const minX = rect.width / 2 + padding;
        const minY = rect.height / 2 + padding;

        const constrainedCenterX = Math.min(Math.max(potentialX, minX), maxX);
        const constrainedCenterY = Math.min(Math.max(potentialY, minY), maxY);

        const newX = constrainedCenterX - rect.width / 2;
        const newY = constrainedCenterY - rect.height / 2;

        if (!shouldMoveButton) {
          setShouldMoveButton(true);
        }

        setNoButtonPosition({ x: newX, y: newY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [showCelebration, shouldMoveButton]);

  if (showCelebration) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-300 via-pink-400 to-rose-400 flex items-center justify-center overflow-hidden relative">
        <div className="balloons">
          {balloons.map((balloon) => (
            <div
              key={balloon.id}
              className="balloon"
              style={{
                left: `${balloon.left}%`,
                animationDelay: `${balloon.delay}s`,
                animationDuration: `${balloon.duration}s`,
              }}
            >
              {balloon.emoji}
            </div>
          ))}
        </div>

        <div
          className="absolute top-12 left-12 text-6xl animate-bounce"
          style={{ animationDuration: "2s" }}
        >
          🎀
        </div>
        <div
          className="absolute top-20 right-16 text-7xl animate-bounce"
          style={{ animationDuration: "2.5s", animationDelay: "0.3s" }}
        >
          💕
        </div>

        <div className="confetti">
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="confetti-piece"
              style={{
                left: `${piece.left}%`,
                animationDelay: `${piece.delay}s`,
                backgroundColor: piece.color,
              }}
            />
          ))}
        </div>

        <div className="text-center z-10 animate-fade-in">
          <div className="text-8xl mb-8 animate-bounce">🎉</div>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 drop-shadow-lg animate-scale-in">
            Yay! 💕
          </h1>
          <p className="text-3xl md:text-5xl text-white font-semibold drop-shadow-md animate-slide-up">
            I knew you'd say yes!
          </p>
          <p className="text-2xl md:text-4xl text-pink-100 mt-4 font-light drop-shadow-md animate-slide-up-delayed">
            Happy Valentine's Day, Marissa! 💖
          </p>
          <p className="text-xl md:text-2xl text-pink-100 mt-4 font-light drop-shadow-md animate-slide-up-delayed">
            You're getting a cute card, but also a cute boyfriend 😘 <br />{" "}
            <span className=" text-[18px]">(also a labubu 🙂)</span>
          </p>
          <div className="mt-12 flex gap-4 justify-center">
            <Heart
              className="w-16 h-16 text-white animate-pulse"
              fill="white"
            />
            <Heart
              className="w-20 h-20 text-white animate-pulse"
              fill="white"
              style={{ animationDelay: "0.2s" }}
            />
            <Heart
              className="w-16 h-16 text-white animate-pulse"
              fill="white"
              style={{ animationDelay: "0.4s" }}
            />
          </div>
        </div>

        <style>{`
          @keyframes float-up {
            0% {
              transform: translateY(100vh) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: translateY(-100vh) rotate(360deg);
              opacity: 0;
            }
          }

          @keyframes confetti-fall {
            0% {
              transform: translateY(-100vh) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: translateY(100vh) rotate(720deg);
              opacity: 0;
            }
          }

          @keyframes fade-in {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes scale-in {
            from {
              transform: scale(0);
            }
            to {
              transform: scale(1);
            }
          }

          @keyframes slide-up {
            from {
              transform: translateY(30px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }

          .balloon {
            position: absolute;
            font-size: 3rem;
            animation: float-up linear infinite;
            pointer-events: none;
          }

          .confetti-piece {
            position: absolute;
            width: 10px;
            height: 10px;
            animation: confetti-fall linear infinite;
            pointer-events: none;
          }

          .animate-fade-in {
            animation: fade-in 1s ease-out;
          }

          .animate-scale-in {
            animation: scale-in 0.5s ease-out;
          }

          .animate-slide-up {
            animation: slide-up 0.8s ease-out 0.3s both;
          }

          .animate-slide-up-delayed {
            animation: slide-up 0.8s ease-out 0.6s both;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-300 to-rose-300 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="floating-hearts">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`,
              fontSize: `${heart.size}rem`,
            }}
          >
            {heart.emoji}
          </div>
        ))}
      </div>

      <div className="absolute top-8 left-8 text-6xl animate-pulse">🎀</div>
      <div
        className="absolute bottom-12 right-8 text-7xl animate-bounce"
        style={{ animationDuration: "2s" }}
      >
        💕
      </div>

      <div className="kitty-corner top-16 right-12">
        <div className="text-9xl">🎀</div>
        <div className="text-8xl mt-2">✨</div>
      </div>
      <div className="kitty-corner bottom-20 left-12">
        <div className="text-9xl">💕</div>
        <div className="text-8xl mt-2">🎀</div>
      </div>

      <div className="max-w-2xl w-full bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 text-center relative z-10">
        <div className="text-8xl mb-8 animate-bounce">🎀</div>

        <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-8 leading-tight">
          Marissa, will you be my Valentine?
        </h1>

        <div className="flex gap-6 justify-center items-start mt-12 flex-wrap">
          <button
            onClick={() => setShowCelebration(true)}
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-2xl md:text-3xl px-16 py-6 rounded-full shadow-lg transform transition-all duration-200 hover:scale-110 hover:shadow-xl"
          >
            YES! 💖
          </button>

          <button
            ref={noButtonRef}
            disabled
            className="bg-gray-300 text-gray-700 font-bold text-xl md:text-2xl px-12 py-6 rounded-full shadow-lg cursor-default"
            style={
              shouldMoveButton
                ? {
                    position: "fixed",
                    left: `${noButtonPosition.x}px`,
                    top: `${noButtonPosition.y}px`,
                    transition: "all 0.4s ease-out",
                    pointerEvents: "none",
                    zIndex: 50,
                  }
                : { pointerEvents: "none" }
            }
          >
            No
          </button>
        </div>

        <p className="text-gray-500 text-sm md:text-base mt-12 italic">
          (no seems a bit rude)
        </p>
      </div>

      <style>{`
        @keyframes float-hearts {
          0% {
            transform: translateY(100vh) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px) rotate(360deg);
            opacity: 0;
          }
        }

        .floating-heart {
          position: absolute;
          animation: float-hearts linear infinite;
          pointer-events: none;
          opacity: 0.6;
        }

        .kitty-corner {
          position: absolute;
          animation: kitty-float 4s ease-in-out infinite;
          opacity: 0.8;
        }

        @keyframes kitty-float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
      `}</style>
    </div>
  );
}
