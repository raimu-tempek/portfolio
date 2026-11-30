"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

/**
 * One TikTok account promoted by the "Currently Creating" section.
 */
interface SocialAccount {
  avatar: string;
  avatarAlt: string;
  handle: string;
  href: string;
  niche: string;
  bio: string;
  followers: string;
  likes: string;
  cta: string;
  tags: string[];
}

const socialAccounts: SocialAccount[] = [
  {
    avatar: "/assets/logo-kilipaww.jpg",
    avatarAlt: "@kilipawww TikTok avatar",
    handle: "@kilipawww",
    href: "https://www.tiktok.com/@kilipawww",
    niche: "Idol Edits · Motion Editing",
    bio: "K-POP idol edits, Twixtor experiments, and cinematic slow-motion edits.",
    followers: "331",
    likes: "137.5K",
    cta: "Visit TikTok →",
    tags: ["K-POP Edits", "Twixtor", "Slow-Mo Editing"],
  },
  {
    avatar: "/assets/logo-ngapainedit.png",
    avatarAlt: "@ngapainedit TikTok avatar",
    handle: "@ngapainedit",
    href: "https://www.tiktok.com/@ngapainedit",
    niche: "Freelance Life · Editing Process",
    bio: "Sharing the real side of freelancing — finding clients, editing, designing, learning, and figuring things out along the way.",
    followers: "740",
    likes: "19.8K",
    cta: "Visit TikTok →",
    tags: ["Freelance Life", "Client Work", "Editing Workflow"],
  },
];

/**
 * "Currently Creating" — the social section between Selected Work and the final CTA.
 * Two TikTok account cards side by side on desktop, stacked on phones.
 */
export default function CurrentlyCreating() {
  return (
    <section
      id="social"
      className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20"
    >
      {/* Kicker + heading + subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-8 md:mb-10"
      >
        <p className="font-satoshi font-bold uppercase tracking-[0.18em] text-accent text-[12px] sm:text-[13px]">
          Social
        </p>
        <h2 className="mt-2.5 font-satoshi font-bold text-[28px] md:text-[34px] text-textPrimary tracking-tight">
          Currently Creating
        </h2>
        <p className="mt-3 text-textSecondary text-[15px] sm:text-[16px] leading-relaxed max-w-[640px]">
          Two TikTok accounts, two different sides of what I do — one for creative
          experiments, the other for documenting my journey as a freelancer.
        </p>
      </motion.div>

      {/* Account cards — one row from the sm breakpoint up, stacked on phones */}
      <div className="flex flex-col sm:flex-row gap-6">
        {socialAccounts.map((account, index) => (
          <motion.div
            key={account.handle}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
              delay: index * 0.12,
            }}
            className="flex-1 flex flex-col"
          >
            <SpotlightCard
              theme="light"
              spotlightColor="#017bfc"
              intensity={0.15}
              spotlightSize={420}
              softness={0.7}
              shape="circle"
              borderGlow={0.6}
              proximity={80}
              smoothing={0.5}
              grain={0.2}
              ambient
              flare
              className="h-full flex flex-col justify-between !p-6 sm:!p-7 md:!p-8 !rounded-3xl"
            >
              {/* Top content */}
              <div className="flex flex-col gap-4">
                {/* Baris atas: foto profil bulat di kiri, ikon share/external-link kecil di kanan */}
                <div className="flex items-center justify-between">
                  <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full overflow-hidden border-2 border-white shadow-sm flex-shrink-0">
                    <Image
                      src={account.avatar}
                      alt={account.avatarAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <a
                    href={account.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${account.handle} on TikTok`}
                    className="h-10 w-10 rounded-full border border-borderSubtle bg-surfaceSubtle hover:bg-white flex items-center justify-center text-textSecondary hover:text-accent hover:border-accent hover:scale-105 active:scale-95 transition-all shadow-sm"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </div>

                {/* Nama/username akun TikTok & Subtitle/kategori */}
                <div>
                  <a
                    href={account.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-satoshi font-bold text-[20px] md:text-[22px] text-textPrimary hover:text-accent transition-colors block"
                  >
                    {account.handle}
                  </a>
                  <p className="mt-1 font-satoshi text-[13px] sm:text-[14px] text-textSecondary font-medium">
                    {account.niche}
                  </p>
                </div>

                {/* Baris tag/pill kecil */}
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {account.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#017bfc] text-white font-satoshi font-bold text-[12px] px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Deskripsi / Bio */}
                <p className="text-textSecondary text-[14px] sm:text-[15px] leading-relaxed">
                  {account.bio}
                </p>
              </div>

              {/* Bottom content: Stats & CTA */}
              <div className="mt-6 flex flex-col gap-4">
                {/* Baris statistik dalam 2 kolom: Followers dan Likes */}
                <div className="grid grid-cols-2 gap-4 py-3.5 px-4 rounded-2xl bg-surfaceSubtle border border-borderSubtle">
                  <div>
                    <span className="block font-satoshi font-bold text-[18px] sm:text-[20px] text-textPrimary leading-tight">
                      {account.followers}
                    </span>
                    <span className="block mt-0.5 font-satoshi text-[12px] text-textSecondary font-medium">
                      Followers
                    </span>
                  </div>
                  <div>
                    <span className="block font-satoshi font-bold text-[18px] sm:text-[20px] text-textPrimary leading-tight">
                      {account.likes}
                    </span>
                    <span className="block mt-0.5 font-satoshi text-[12px] text-textSecondary font-medium">
                      Likes
                    </span>
                  </div>
                </div>

                {/* Tombol penuh lebar di bagian bawah */}
                <a
                  href={account.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center bg-accent text-white font-satoshi font-bold text-[14px] sm:text-[15px] py-3.5 px-6 rounded-full shadow-button hover:bg-blue-600 hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  {account.cta}
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
