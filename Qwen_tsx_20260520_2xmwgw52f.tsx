import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);
  const currentOpacityRef = useRef(0);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const animateFade = useCallback(
    (
      targetOpacity: number,
      duration: number,
      onComplete?: () => void
    ) => {
      cancelFade();
      const startOpacity = currentOpacityRef.current;
      const delta = targetOpacity - startOpacity;
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const newOpacity = startOpacity + delta * progress;
        currentOpacityRef.current = newOpacity;
        if (videoRef.current) {
          videoRef.current.style.opacity = String(newOpacity);
        }

        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          if (onComplete) onComplete();
        }
      };

      fadeFrameRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = "0";
    currentOpacityRef.current = 0;

    const handleLoadedData = () => {
      video.play().catch(() => {});
      animateFade(1, 500);
    };

    const handleTimeUpdate = () => {
      if (!video.duration || video.duration === Infinity) return;
      const remaining = video.duration - video.currentTime;

      if (remaining <= 0.55 && !fadingOutRef.current) {
        fadingOutRef.current = true;
        animateFade(0, 500);
      }
    };

    const handleEnded = () => {
      if (videoRef.current) {
        videoRef.current.style.opacity = "0";
      }
      currentOpacityRef.current = 0;
      fadingOutRef.current = false;

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(() => {});
          animateFade(1, 500);
        }
      }, 100);
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      cancelFade();
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
    };
  }, [animateFade, cancelFade]);

  const navLinks = [
    "Platform",
    "How it works",
    "AI Defense",
    "Connections",
    "Insights",
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden flex flex-col justify-between select-none">
      {/* Navigation Bar */}
      <nav className="relative z-20 px-8 py-6">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Logo */}
          <div className="text-xl font-semibold tracking-tight text-white">
            velorix
          </div>

          {/* Center: Dark Glass Nav */}
          <div className="dark-glass rounded-full px-6 py-2.5 flex items-center gap-6 text-sm text-white/60 font-medium">
            {navLinks.map((link) => (
              <span
                key={link}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {link}
              </span>
            ))}
          </div>

          {/* Right: CTA */}
          <button className="bg-white text-black rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-neutral-200 transition-colors">
            Join the wait
          </button>
        </div>
      </nav>

      {/* Hero Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-16 px-6 text-center space-y-8">
        {/* Heading */}
        <h1
          className="text-white text-4xl md:text-5xl lg:text-6xl font-light tracking-tight max-w-4xl leading-[1.15]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Where precision finds its edge and vision rewrites what comes next
        </h1>

        {/* Subtitle */}
        <p
          className="text-white/40 text-xs md:text-sm tracking-widest leading-relaxed max-w-xl lowercase"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          a seamless bridge - where raw ambition and machine clarity converge as
          one
        </p>

        {/* CTA Button */}
        <button className="bg-white text-black font-semibold rounded-full px-6 py-3 text-sm flex items-center gap-2 hover:bg-neutral-200 transition-colors">
          Watch it unfold
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Bottom Centered Star Video */}
      <div className="relative z-0 flex justify-center -mb-24 md:-mb-32">
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/velorix_chrome_star.mp4"
          muted
          playsInline
          className="w-72 h-72 md:w-[480px] md:h-[480px] object-contain select-none pointer-events-none"
          style={{ opacity: 0 }}
        />
      </div>

      {/* Injected Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400&display=swap');

        .dark-glass {
          background: rgba(10, 10, 10, 0.45);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.05),
                      0 10px 30px rgba(0, 0, 0, 0.5);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}