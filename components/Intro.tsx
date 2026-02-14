"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, Github, Instagram, Linkedin, Mail, Twitter } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import { siteData } from "@/data/site";

const socialLinks = [
  { href: siteData.links.github, label: "GitHub", icon: Github },
  { href: siteData.links.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: siteData.links.email, label: "Email", icon: Mail },
  { href: siteData.links.instagram, label: "Instagram", icon: Instagram },
  { href: siteData.links.twitter, label: "X/Twitter", icon: Twitter },
  { href: siteData.links.codechef, label: "CodeChef", icon: Code2 }
];

export default function Intro() {
  return (
    <SectionWrapper id="intro" className="pt-24 md:pt-28">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        <div className="order-1">
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-4 shadow-glow">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
              <Image src="/portrait.jpg" alt="Sakshi portrait" fill priority className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(15,23,42,0.08),rgba(15,23,42,0.45)_55%,rgba(15,23,42,0.7))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.18),transparent_38%),radial-gradient(circle_at_84%_76%,rgba(167,139,250,0.16),transparent_42%)]" />
            </div>
            <svg
              viewBox="0 0 240 90"
              className="pointer-events-none absolute -bottom-1 left-6 h-16 w-52 opacity-85"
              aria-hidden="true"
            >
              <path
                d="M6 64 C34 16, 58 86, 84 44 C104 12, 136 74, 168 40 C184 24, 206 56, 232 34"
                fill="none"
                stroke="white"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="order-2 space-y-6 text-center lg:text-left">
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">{siteData.introHeading}</h1>
            <p className="mx-auto max-w-2xl text-sm text-slate-300 sm:text-base lg:mx-0">{siteData.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
                  aria-label={item.label}
                  title={item.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          <div className="mx-auto w-full max-w-3xl rounded-2xl border border-white/10 bg-slate-900/60 text-left shadow-glow lg:mx-0">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-slate-400">{siteData.terminalTitle}</span>
            </div>
            <div className="space-y-3.5 overflow-x-auto px-4 py-4 font-mono text-sm text-slate-200 sm:px-6">
              {siteData.focusLines.map((line, index) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.18, duration: 0.35 }}
                    className="whitespace-nowrap"
                  >
                    {line}
                  </motion.p>
                ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
