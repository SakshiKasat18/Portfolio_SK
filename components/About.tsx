"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { FileText, Pause, Play } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import { siteData } from "@/data/site";

export default function About() {
  const displayName = "SAKSHI";
  const letters = displayName.split("");
  const letterTilts = [-3, 2.4, -1.8, 3.1, -2.2, 2.6];
  const seriousRef = useRef<HTMLAudioElement>(null);
  const enthusiastRef = useRef<HTMLAudioElement>(null);
  const [selectedMode, setSelectedMode] = useState<"serious" | "enthusiastic">("serious");
  const [isPlaying, setIsPlaying] = useState(false);

  const getAudioByMode = (mode: "serious" | "enthusiastic") =>
    mode === "serious" ? seriousRef.current : enthusiastRef.current;

  const handleModeChange = (mode: "serious" | "enthusiastic") => {
    if (mode === selectedMode) {
      return;
    }

    const current = getAudioByMode(selectedMode);
    const nextAudio = getAudioByMode(mode);

    if (!current || !nextAudio) {
      setSelectedMode(mode);
      return;
    }

    const wasPlaying = !current.paused;
    current.pause();
    current.currentTime = 0;
    setSelectedMode(mode);

    if (wasPlaying) {
      nextAudio.currentTime = 0;
      void nextAudio.play();
      setIsPlaying(true);
      return;
    }

    setIsPlaying(false);
  };

  const handleListen = () => {
    const current = getAudioByMode(selectedMode);
    const other = getAudioByMode(selectedMode === "serious" ? "enthusiastic" : "serious");

    if (!current || !other) {
      return;
    }

    if (!other.paused) {
      other.pause();
      other.currentTime = 0;
    }

    if (current.paused) {
      void current.play();
      setIsPlaying(true);
      return;
    }

    current.pause();
    setIsPlaying(false);
  };

  return (
    <SectionWrapper id="about">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,24rem)_1px_minmax(0,1fr)] lg:gap-8">
        <div className="space-y-5">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-glow">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-cyan-300/35 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                <Image src="/image.png" alt="About thumbnail" fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                <div>
                  <p className="text-base font-medium text-slate-100">About me</p>
                  <p className="text-xs text-slate-400">by AI</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleModeChange("serious")}
                    className={
                      selectedMode === "serious"
                        ? "rounded-full bg-cyan-300/20 px-3 py-1 text-xs font-medium text-cyan-100"
                        : "rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-slate-300"
                    }
                  >
                    serious
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeChange("enthusiastic")}
                    className={
                      selectedMode === "enthusiastic"
                        ? "rounded-full bg-cyan-300/20 px-3 py-1 text-xs font-medium text-cyan-100"
                        : "rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-slate-300"
                    }
                  >
                    enthusiastic
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleListen}
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/45 bg-cyan-400/10 px-3.5 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  {isPlaying ? "Pause" : "Listen all about me!"}
                </button>
              </div>
            </div>
          </div>

          <motion.div
            className="group name-reflect relative inline-flex flex-wrap text-5xl font-bold leading-none text-white sm:text-7xl lg:text-8xl"
            data-reflect={displayName}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {letters.map((char, i) => {
              return (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  whileHover={{ y: -8, rotate: letterTilts[i] }}
                  whileTap={{ y: -8, rotate: letterTilts[i] }}
                  transition={{
                    opacity: { duration: 0.32, delay: i * 0.06 },
                    y: { duration: 0.38, delay: i * 0.02, type: "spring", stiffness: 320, damping: 22 },
                    rotate: { duration: 0.38, delay: i * 0.02, type: "spring", stiffness: 280, damping: 20 }
                  }}
                  className="bg-gradient-to-b from-cyan-100 via-sky-200 to-violet-300 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(103,232,249,0.16)] transition duration-200 group-hover:brightness-110 group-hover:drop-shadow-[0_0_18px_rgba(129,140,248,0.35)]"
                >
                  {char}
                </motion.span>
              );
            })}
          </motion.div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/25 to-transparent lg:hidden" />
        <div className="hidden w-px bg-gradient-to-b from-transparent via-white/25 to-transparent lg:block" aria-hidden="true" />

        <div className="mx-auto w-full max-w-3xl space-y-5 lg:mx-0 lg:self-start">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">About</h2>
          <p className="max-w-2xl text-slate-300">
            I&apos;m a first-year computer science student building toward backend and systems work through open source and
            project-driven learning. I focus on how APIs, services, and data flow fit together in practical products.
          </p>
          <p className="max-w-2xl text-slate-300">
            Most of my progress comes from reading production code, shipping small features, and fixing real issues. That
            process keeps me grounded in test quality, contributor workflows, and how software evolves in the real world.
          </p>

          <a
            href="/resume.pdf"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-300/45 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 sm:w-auto"
          >
            <FileText size={16} />
            Resume
          </a>
        </div>

        <audio
          ref={seriousRef}
          preload="none"
          src="/audio/serious.mp3"
          onPause={() => {
            if (selectedMode === "serious") {
              setIsPlaying(false);
            }
          }}
          onEnded={() => setIsPlaying(false)}
        />
        <audio
          ref={enthusiastRef}
          preload="none"
          src="/audio/enthusiastic.mp3"
          onPause={() => {
            if (selectedMode === "enthusiastic") {
              setIsPlaying(false);
            }
          }}
          onEnded={() => setIsPlaying(false)}
        />
      </div>
    </SectionWrapper>
  );
}
