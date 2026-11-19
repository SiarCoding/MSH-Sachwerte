"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { PillButton } from "@/components/PillButton";
import { cn } from "@/lib/utils";

/**
 * "Latest blog" section (white).
 * Desktop 1440: section pad 100/40/60, container 1340 (pt 80, gap 60) with top hairline,
 * header row (eyebrow + 60px Spectral h2 | light pill 275px), 3-col card grid (gap 24, row 390).
 * Tablet: 2 cards, container px 16, h2 46px. Phone: 2 cards stacked, h2 40px.
 */

type BlogPost = {
  date: string;
  title: string;
  image: string;
  href: string;
};

const posts: BlogPost[] = [
  {
    date: "Sep 5, 2024",
    title: "What buyers should know before purchasing in California",
    image: "/images/blog-1.png",
    href: "/blog/what-buyers-should-know",
  },
  {
    date: "Jun 19, 2025",
    title: "How to position your home to achieve good sale outcome",
    image: "/images/blog-2.webp",
    href: "/blog/how-to-position-your-home",
  },
  {
    date: "Jul 10, 2024",
    title: "Understanding off-plan investments in California",
    image: "/images/blog-3.webp",
    href: "/blog/understanding-off-plan",
  },
];

const spring = { type: "spring", stiffness: 300, damping: 30 } as const;

function BlogCard({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <motion.div initial="rest" animate="rest" whileHover="hover" className={cn("h-[390px]", className)}>
      <Link href={post.href} className="relative flex h-full flex-col items-center gap-4 pl-6">
        <span aria-hidden="true" className="absolute top-0 left-0 z-[1] h-full w-px bg-[rgba(22,35,27,0.16)]" />
        <span className="relative block h-[290px] w-full shrink-0 overflow-hidden">
          <motion.span
            className="absolute inset-0 block"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
            transition={spring}
          >
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(min-width: 1200px) 407px, (min-width: 810px) 420px, 336px"
              className="object-cover"
            />
          </motion.span>
        </span>
        <span className="flex w-full flex-col items-start justify-center gap-2">
          <span className="block font-sans text-[14px] leading-[16.8px] text-ink opacity-65">{post.date}</span>
          <h6 className="w-[95%] font-serif text-balance text-[23px] leading-[27.6px] font-light tracking-[-1.15px] text-ink tablet:text-[22px] tablet:leading-[26.4px] tablet:tracking-[-1.1px] desktop:text-[25px] desktop:leading-[30px] desktop:tracking-[-1.25px]">
            {post.title}
          </h6>
        </span>
      </Link>
    </motion.div>
  );
}

export function BlogSection() {
  return (
    <section className="relative z-[1] flex flex-col items-center bg-white px-[15px] pt-12 pb-20 tablet:px-10 tablet:pt-[100px] tablet:pb-[60px]">
      <div className="relative mx-auto flex w-full max-w-[1340px] flex-col items-center gap-[50px] pt-20 tablet:gap-[60px] tablet:px-4 desktop:px-0">
        {/* top hairline */}
        <span aria-hidden="true" className="absolute top-0 left-0 h-px w-full bg-[rgba(22,35,27,0.16)]" />

        {/* header */}
        <div className="relative flex w-full flex-col items-start justify-center gap-6 pl-[30px] tablet:flex-row tablet:items-end tablet:gap-[60px] tablet:pl-0">
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-full w-px bg-linear-to-b from-[rgba(0,0,0,0.25)] to-[rgba(0,0,0,0)]"
          />
          <div className="flex w-full min-w-0 flex-col items-start justify-center gap-[7px] tablet:flex-1 tablet:gap-[10px] tablet:pl-9">
            <p className="font-sans text-[13px] leading-[15px] tracking-[0.52px] text-ink uppercase opacity-70">
              latest BLOG
            </p>
            <h2 className="max-w-[330px] font-serif text-balance text-[40px] leading-[40px] font-light tracking-[-2.2px] text-ink tablet:max-w-[541px] tablet:text-[46px] tablet:leading-[46px] tablet:tracking-[-2.53px] desktop:max-w-[600px] desktop:text-[60px] desktop:leading-[60px] desktop:tracking-[-3.3px]">
              Insights on real estate and market trends
            </h2>
          </div>
          <PillButton href="/blog" label="See all insights" variant="light" className="w-[275px] shrink-0" />
        </div>

        {/* cards */}
        <div className="grid w-full grid-cols-1 gap-x-6 gap-y-8 tablet:grid-cols-2 desktop:grid-cols-3">
          {posts.map((post, i) => (
            <BlogCard key={post.href} post={post} className={i === 2 ? "hidden desktop:block" : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
