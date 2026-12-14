"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

interface HeroProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  image: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ eyebrow, title, titleAccent, subtitle, image }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const words = title.split(" ");

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-espresso text-ivory">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
        <motion.div
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease }}
          className="absolute inset-0"
        >
          <Image src={image} alt="" fill priority sizes="100vw" quality={80} className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(46_38_34/0.35),rgb(46_38_34/0.75))]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-espresso/70 to-transparent" />

      <motion.div style={{ opacity: contentOpacity }} className="container-site pt-28 pb-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="eyebrow mb-8 text-ivory/75"
        >
          {eyebrow}
        </motion.p>
        <h1 className="display-title mx-auto max-w-5xl text-[2.9rem] text-ivory sm:text-7xl lg:text-[6.4rem]">
          <span className="block">
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.45 + i * 0.09, ease }}
                >
                  {word}
                  {i < words.length - 1 ? "\u00a0" : ""}
                </motion.span>
              </span>
            ))}
          </span>
          {titleAccent && (
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.em
                className="inline-block"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.5 + words.length * 0.09, ease }}
              >
                {titleAccent}
              </motion.em>
            </span>
          )}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease }}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg"
        >
          {subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease }}
          className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/services" className="btn-light w-full sm:w-auto">
            Découvrir nos services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="btn-outline-light w-full sm:w-auto">
            Nous contacter
          </Link>
        </motion.div>
      </motion.div>

      <motion.a
        href="#presentation"
        aria-label="Faire défiler vers la présentation"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.6rem] font-semibold tracking-[0.3em] text-ivory/70 uppercase"
      >
        Défiler
        <span className="flex h-10 w-6 justify-center rounded-full border border-ivory/40 pt-2">
          <motion.span
            animate={reduce ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3 w-3" />
          </motion.span>
        </span>
      </motion.a>
    </section>
  );
}
