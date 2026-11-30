"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import FlipCard from "./FlipCard";

export default function AboutSection() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20 scroll-mt-20"
    >
      {/* ------------------------------------------------------------
       * Bagian Atas (2 Kolom):
       * Kiri: FlipCard ID Card 3D + Polaroid Stamp dengan soft shadow
       * Kanan: Bio Copy + Informasi Education
       * ------------------------------------------------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Kolom Kiri: 3D FlipCard ID Card */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center pt-5 lg:pt-0">
          <div className="relative inline-block">
            <FlipCard
              front={
                <img
                  src="/id-card-front.webp"
                  alt="ID Card Front"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              }
              back={
                <img
                  src="/id-card-back.webp"
                  alt="ID Card Back"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              }
              axis="y"
              flipOnClick
              draggable
              dragDistance={0}
              tilt
              tiltMax={12}
              glare
              glareOpacity={0.22}
              hoverScale={1.03}
              perspective={1100}
              stiffness={170}
              damping={20}
              width={300}
              height={450}
              radius={22}
              shadow
              shadowColor="#000000"
              shadowOpacity={0.30}
            />

            {/* Polaroid / Stamp avatar overlapping the top-right corner with soft realistic drop shadow */}
            <div
              className="absolute -top-5 -right-5 z-20 pointer-events-none rotate-[7deg] select-none"
              style={{
                filter:
                  "drop-shadow(0 10px 18px rgba(0, 0, 0, 0.20)) drop-shadow(0 3px 6px rgba(0, 0, 0, 0.09))",
              }}
            >
              <img
                src="/assets/muka-animasi.png"
                alt="Muhammad Faishal Syarif Animated Avatar Stamp"
                className="hero-photo-muka-animasi"
              />
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Bio Copy + Informasi Education */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <span className="font-satoshi font-bold uppercase tracking-[0.18em] text-accent text-[12px] sm:text-[13px]">
            About Me
          </span>
          <h2 className="mt-3 font-satoshi font-bold text-[22px] sm:text-[26px] md:text-[30px] lg:text-[32px] leading-snug sm:leading-snug md:leading-snug text-textPrimary tracking-tight">
            Hey, I’m Faishal. Digital Business graduate who thinks in design,
            writes in strategy, and edits in between.
          </h2>
          <p className="mt-4 font-satoshi text-[15px] sm:text-[16px] md:text-[17px] leading-relaxed text-textSecondary">
            I’ve led student mentoring, built brand identities, and shipped
            content that moves numbers — always looking for the next thing to figure
            out.
          </p>

          {/* Informasi Education — ukuran font & logo proporsional dengan bio */}
          <div className="mt-7 sm:mt-8 flex items-center gap-4 sm:gap-5">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex-shrink-0 flex items-center justify-center">
              <Image
                src="/assets/logo telkom.png"
                alt="Telkom University"
                width={60}
                height={60}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-satoshi font-bold text-[22px] sm:text-[26px] md:text-[30px] lg:text-[32px] leading-snug sm:leading-snug md:leading-snug text-textPrimary tracking-tight">
                Telkom University Surabaya
              </h3>
              <p className="mt-1 font-satoshi text-[15px] sm:text-[16px] md:text-[17px] leading-relaxed text-textSecondary">
                Digital Business | 2022–2026 | GPA 3.77 / 4.00
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------
       * Bagian Bawah (Full-width):
       * Stats Card (3 Kolom dengan animasi CountUp)
       * ------------------------------------------------------------ */}
      <div className="mt-12 sm:mt-40">
        <div className="bg-white rounded-4xl p-7 sm:p-9 border border-borderSubtle shadow-sm flex flex-col justify-center hover:scale-[1.01] transition-transform duration-300">
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:gap-3 md:gap-6">
            {/* Stat 1 */}
            <div>
              <div className="font-satoshi font-black text-accent text-[38px] sm:text-[48px] lg:text-[54px] leading-none tracking-tight">
                <CountUp
                  end={2}
                  duration={1.8}
                  enableScrollSpy
                  scrollSpyOnce
                  suffix="+"
                />
              </div>
              <div className="text-[14px] sm:text-[15px] text-textSecondary mt-2 font-medium">
                Years of Experience
              </div>
            </div>

            {/* Stat 2 */}
            <div>
              <div className="font-satoshi font-black text-accent text-[38px] sm:text-[48px] lg:text-[54px] leading-none tracking-tight">
                <CountUp
                  end={150}
                  duration={1.8}
                  enableScrollSpy
                  scrollSpyOnce
                  suffix="+"
                />
              </div>
              <div className="text-[14px] sm:text-[15px] text-textSecondary mt-2 font-medium">
                Projects Completed
              </div>
            </div>

            {/* Stat 3 */}
            <div>
              <div className="font-satoshi font-black text-accent text-[38px] sm:text-[48px] lg:text-[54px] leading-none tracking-tight">
                <CountUp
                  end={6}
                  duration={1.8}
                  enableScrollSpy
                  scrollSpyOnce
                  suffix="+"
                />
              </div>
              <div className="text-[14px] sm:text-[15px] text-textSecondary mt-2 font-medium">
                Clients &amp; Projects
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
