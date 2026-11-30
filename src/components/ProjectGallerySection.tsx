"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  graphicDesignProjects,
  type GraphicDesignProject,
} from "@/lib/graphicDesignProjects";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Play,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------ */

/** Button rendered at the bottom of a card (repo / live demo). */
interface ProjectAction {
  icon: LucideIcon;
  label: string;
  href: string;
  variant: "outline" | "accent";
  target?: string;
  rel?: string;
}

/** Card used by the Website section. */
interface ProjectCard {
  title: string;
  description: string;
  aspect: string;
  image?: { src: string; alt: string };
  techStack?: string[];
  actions?: ProjectAction[];
}

/** YouTube Short shown by the Video editing section. */
interface VideoItem {
  id: string;
  title: string;
}

/** Tile used by the Thumbnail design section. */
interface MediaTile {
  id: string;
  title: string;
  src: string;
}

/* ------------------------------------------------------------------
 * Data
 * ------------------------------------------------------------------ */

// 1. Website Projects
const websiteProjects: ProjectCard[] = [
  {
    title: "Jobora",
    description:
      "A career and finance tracker web app designed to help job seekers organize application pipelines, track interview stages, and manage career finances.",
    aspect: "aspect-[16/10]",
    image: {
      src: "/assets/website-portofolio/jobora-thumbnail.png",
      alt: "Jobora — cover",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    actions: [
      {
        icon: Github,
        label: "GitHub",
        href: "https://github.com/raimu-tempek/jobora",
        variant: "outline",
        target: "_blank",
        rel: "noopener noreferrer",
      },
      {
        icon: ExternalLink,
        label: "Live demo",
        href: "https://jobora-six.vercel.app/",
        variant: "accent",
        target: "_blank",
        rel: "noopener noreferrer",
      },
    ],
  },
  {
    title: "23Bouquet",
    description:
      "A custom bouquet e-commerce site where customers pick their own flowers, colors, and wrapping. Designed and built end to end, from UX design to a live storefront.",
    aspect: "aspect-[16/10]",
    image: {
      src: "/assets/website-portofolio/23bouquet-thumbnail.webp",
      alt: "23Bouquet — cover",
    },
    techStack: ["Vite", "TypeScript"],
    actions: [
      {
        icon: Github,
        label: "GitHub",
        href: "https://github.com/raimu-tempek/23bouquet",
        variant: "outline",
        target: "_blank",
        rel: "noopener noreferrer",
      },
      {
        icon: ExternalLink,
        label: "Live demo",
        href: "https://23bouquet.vercel.app/",
        variant: "accent",
        target: "_blank",
        rel: "noopener noreferrer",
      },
    ],
  },
  {
    title: "Aesthetic Quiz",
    description:
      "A 7-question quiz that figures out which aesthetic you are, from clean girl to modern wastra. Built as a side project to explore interactive UI and playful copywriting.",
    aspect: "aspect-[16/10]",
    image: {
      src: "/assets/website-portofolio/aesthetic-quiz-thumbnail.webp",
      alt: "Aesthetic Quiz — cover",
    },
    techStack: ["Next.js", "TypeScript"],
    actions: [
      {
        icon: Github,
        label: "GitHub",
        href: "https://github.com/raimu-tempek/aesthetic-quiz",
        variant: "outline",
        target: "_blank",
        rel: "noopener noreferrer",
      },
      {
        icon: ExternalLink,
        label: "Live demo",
        href: "https://aesthetic-quiz.vercel.app/",
        variant: "accent",
        target: "_blank",
        rel: "noopener noreferrer",
      },
    ],
  },
];

// 2. Graphic Design Projects — imported from src/lib/graphicDesignProjects.ts

// 3. Video Editing Projects — exactly the top 6 items displayed
const videoEditingProjects: VideoItem[] = [
  { id: "CffdI_JnaCc", title: "Video 1" },
  { id: "jDjuSFbpOVI", title: "Video 2" },
  { id: "H2ps6VmotpY", title: "Video 3" },
  { id: "CfYLQ7jkc1g", title: "Video 4" },
  { id: "leNDp44s69s", title: "Video 5" },
  { id: "WVMjYCkukKM", title: "Video 6" },
];

// 4. Thumbnail Design Projects — all 13 items displayed
const thumbnailDesignProjects: MediaTile[] = Array.from(
  { length: 13 },
  (_, index) => {
    const number = index + 1;
    return {
      id: `thumb-${number}`,
      title: `Thumbnail ${number}`,
      src: `/assets/thumbnail/${number}.webp`,
    };
  }
);

/* ------------------------------------------------------------------
 * Layout & Hover Styling
 * ------------------------------------------------------------------ */

const CARD_GRID_2_COL = "grid-cols-1 sm:grid-cols-2 gap-6";
const CARD_GRID_3_COL = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6";
const TILE_GRID_3_COL = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4";

const GALLERY_CARD_HOVER_CLASS =
  "shadow-sm transition-[transform,box-shadow] duration-300 [@media(hover:hover)]:hover:scale-[1.02] [@media(hover:hover)]:hover:shadow-md";
const GALLERY_MEDIA_ZOOM_CLASS =
  "transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105";

/* ------------------------------------------------------------------
 * Card Components
 * ------------------------------------------------------------------ */

/** Card for Website projects */
function ProjectCardItem({ item }: { item: ProjectCard }) {
  const hasActions = Boolean(item.actions && item.actions.length > 0);

  return (
    <div
      className={`group flex h-full flex-col overflow-hidden rounded-4xl border border-borderSubtle bg-white ${GALLERY_CARD_HOVER_CLASS}`}
    >
      <div
        className={`relative w-full shrink-0 overflow-hidden bg-gray-200 ${item.aspect}`}
      >
        {item.image ? (
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 496px"
            className={`object-cover ${GALLERY_MEDIA_ZOOM_CLASS}`}
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h4 className="font-satoshi font-bold text-[20px] md:text-[22px] text-textPrimary">
          {item.title}
        </h4>

        <div className="w-full max-w-[420px]">
          <p className="mt-2 font-satoshi text-[14px] leading-relaxed text-textSecondary">
            {item.description}
          </p>

          {item.techStack && item.techStack.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.techStack.map((tech) => (
                <span
                  key={`${item.title}-tech-${tech}`}
                  className="rounded-full border border-borderSubtle bg-surfaceSubtle px-2.5 py-1 font-satoshi text-[13px] leading-none text-textPrimary"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : null}

          {hasActions ? (
            <div className="mt-4 grid grid-cols-2 items-stretch gap-2">
              {item.actions?.map((action, index) => {
                const ActionIcon = action.icon;
                return (
                  <a
                    key={`${item.title}-action-${index}`}
                    href={action.href}
                    target={action.target}
                    rel={action.rel}
                    className={`flex !w-full min-w-0 items-center justify-center gap-1.5 rounded-full px-3 py-2 font-satoshi text-[12px] font-medium transition-colors ${
                      action.variant === "accent"
                        ? "bg-accent text-white hover:bg-blue-600"
                        : "border border-borderSubtle bg-surfaceSubtle text-textPrimary hover:border-accent hover:text-accent"
                    }`}
                  >
                    <ActionIcon size={14} className="shrink-0" />
                    <span className="truncate">{action.label}</span>
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>

        {hasActions ? null : (
          <div className="mt-6 flex flex-1 items-end justify-end">
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 font-satoshi font-bold text-[14px] text-textPrimary hover:text-accent transition-colors group/link"
            >
              <span>Discover more</span>
              <ArrowRight
                size={16}
                className="group-hover/link:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/** Card for Graphic Design projects */
function DesignProjectCardItem({
  item,
  aspect,
}: {
  item: GraphicDesignProject;
  aspect: string;
}) {
  const [coverFailed, setCoverFailed] = useState(false);
  const coverSrc = coverFailed ? undefined : item.cover;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex h-full flex-col overflow-hidden rounded-4xl border border-borderSubtle bg-white ${GALLERY_CARD_HOVER_CLASS} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
    >
      <div
        className={`relative w-full shrink-0 overflow-hidden bg-gray-200 ${aspect}`}
      >
        {coverSrc ? (
          <Image
            src={coverSrc}
            alt={`${item.title} — cover`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 496px"
            className={`object-cover ${GALLERY_MEDIA_ZOOM_CLASS}`}
            onError={() => setCoverFailed(true)}
          />
        ) : null}
      </div>

      <div className="flex flex-1 items-start justify-between gap-3 p-6 md:p-7">
        <div className="min-w-0">
          <h4 className="font-satoshi font-bold text-[20px] md:text-[22px] text-textPrimary">
            {item.title}
          </h4>
          <p className="mt-1 font-satoshi text-[14px] text-textSecondary">
            {item.category}
          </p>
        </div>

        <ExternalLink
          size={16}
          aria-hidden="true"
          className="mt-1 shrink-0 text-textSecondary transition-colors duration-200 group-hover:text-accent"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </div>
    </a>
  );
}

/** Card for YouTube Short videos */
function ShortVideoCard({
  item,
  aspect,
  isPlaying,
  onPlay,
}: {
  item: VideoItem;
  aspect: string;
  isPlaying: boolean;
  onPlay: (id: string) => void;
}) {
  const [useFallbackThumbnail, setUseFallbackThumbnail] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${item.id}/${
    useFallbackThumbnail ? "hqdefault" : "maxresdefault"
  }.jpg`;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-4xl bg-black ${aspect}`}
    >
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0&playsinline=1`}
          title={item.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => onPlay(item.id)}
          aria-label={item.title}
          className="group absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          <img
            src={thumbnailUrl}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onError={() => setUseFallbackThumbnail(true)}
            className={`absolute inset-0 h-full w-full object-cover ${GALLERY_MEDIA_ZOOM_CLASS}`}
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
              <Play
                size={22}
                aria-hidden="true"
                className="translate-x-[1px] fill-current"
              />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

/** Tile for Thumbnails */
function MediaTileItem({ item, aspect }: { item: MediaTile; aspect: string }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-borderSubtle bg-white ${GALLERY_CARD_HOVER_CLASS} ${aspect}`}
    >
      <Image
        src={item.src}
        alt={item.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 344px"
        className={`object-cover ${GALLERY_MEDIA_ZOOM_CLASS}`}
      />
    </div>
  );
}

/* ------------------------------------------------------------------
 * Main Component
 * ------------------------------------------------------------------ */

export default function ProjectGallerySection() {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  return (
    <section
      id="works"
      className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-16 md:pb-24"
    >
      {/* ------------------------------------------------------------
       * 1. Website Section
       * ------------------------------------------------------------ */}
      <motion.div
        id="website"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="scroll-mt-28"
      >
        <div className="mb-6 md:mb-8">
          <h2 className="font-satoshi font-bold text-[26px] sm:text-[30px] md:text-[34px] text-textPrimary tracking-tight">
            Website &amp; Web Apps
          </h2>
          <p className="mt-1.5 text-textSecondary text-[14px] sm:text-[15px] leading-relaxed max-w-[620px]">
            Custom web applications and interactive digital platforms built from scratch with modern frameworks and responsive UI.
          </p>
        </div>

        <div className={`grid ${CARD_GRID_3_COL}`}>
          {websiteProjects.map((item) => (
            <ProjectCardItem key={item.title} item={item} />
          ))}
        </div>
      </motion.div>

      {/* Visual Divider */}
      <div className="my-16 md:my-24 border-t border-borderSubtle/60" />

      {/* ------------------------------------------------------------
       * 2. Graphic Design Section
       * ------------------------------------------------------------ */}
      <motion.div
        id="graphic-design"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="scroll-mt-28"
      >
        <div className="mb-6 md:mb-8">
          <h2 className="font-satoshi font-bold text-[26px] sm:text-[30px] md:text-[34px] text-textPrimary tracking-tight">
            Graphic Design
          </h2>
          <p className="mt-1.5 text-textSecondary text-[14px] sm:text-[15px] leading-relaxed max-w-[620px]">
            Case study &amp; portfolio design — brand identities, UX case studies, and editorial layouts published on Behance.
          </p>
        </div>

        <div className={`grid ${CARD_GRID_2_COL}`}>
          {graphicDesignProjects.map((item) => (
            <DesignProjectCardItem
              key={item.title}
              item={item}
              aspect="aspect-[16/10]"
            />
          ))}
        </div>
      </motion.div>

      {/* Visual Divider */}
      <div className="my-16 md:my-24 border-t border-borderSubtle/60" />

      {/* ------------------------------------------------------------
       * 3. Video Editing Section (Max 6 Items)
       * ------------------------------------------------------------ */}
      <motion.div
        id="video-editing"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="scroll-mt-28"
      >
        <div className="mb-6 md:mb-8">
          <h2 className="font-satoshi font-bold text-[26px] sm:text-[30px] md:text-[34px] text-textPrimary tracking-tight">
            Video Editing
          </h2>
          <p className="mt-1.5 text-textSecondary text-[14px] sm:text-[15px] leading-relaxed max-w-[620px]">
            Short-form motion edits, idol pacing experiments, and cinematic timing. Click any card to preview.
          </p>
        </div>

        <div className={`grid ${CARD_GRID_3_COL}`}>
          {videoEditingProjects.map((item) => (
            <ShortVideoCard
              key={item.id}
              item={item}
              aspect="aspect-[9/16]"
              isPlaying={playingVideoId === item.id}
              onPlay={setPlayingVideoId}
            />
          ))}
        </div>
      </motion.div>

      {/* Visual Divider */}
      <div className="my-16 md:my-24 border-t border-borderSubtle/60" />

      {/* ------------------------------------------------------------
       * 4. Thumbnail Design Section (All Items)
       * ------------------------------------------------------------ */}
      <motion.div
        id="thumbnail-design"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="scroll-mt-28"
      >
        <div className="mb-6 md:mb-8">
          <h2 className="font-satoshi font-bold text-[26px] sm:text-[30px] md:text-[34px] text-textPrimary tracking-tight">
            Thumbnail Design
          </h2>
          <p className="mt-1.5 text-textSecondary text-[14px] sm:text-[15px] leading-relaxed max-w-[620px]">
            High-CTR YouTube thumbnail designs crafted with bold visual hierarchy, expressive color grading, and strong focal points.
          </p>
        </div>

        <div className={`grid ${TILE_GRID_3_COL}`}>
          {thumbnailDesignProjects.map((item) => (
            <MediaTileItem key={item.id} item={item} aspect="aspect-video" />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
