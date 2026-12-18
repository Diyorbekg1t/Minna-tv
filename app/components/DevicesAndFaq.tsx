"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Tv,
  Laptop,
  Tablet,
  Smartphone,
  Gamepad2,
  Globe,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FaqItem {
  question: string;
  answer: string;
}

const appleEase = [0.16, 1, 0.3, 1] as const;

const devices = [
  { name: "Smart TVs", detail: "Samsung, LG, Sony, Vizio", icon: Tv },
  { name: "Desktop & Mac", detail: "macOS, Windows, Linux", icon: Laptop },
  { name: "Tablets", detail: "iPadOS & Android", icon: Tablet },
  { name: "Phones", detail: "iOS & Android", icon: Smartphone },
  { name: "Consoles", detail: "PlayStation & Xbox", icon: Gamepad2 },
  { name: "Web Browser", detail: "Stream directly online", icon: Globe },
];

const faqs: FaqItem[] = [
  {
    question: "What is minna tv?",
    answer:
      "minna tv is a cinematic streaming service featuring critically acclaimed Minna Originals, movies, and series in 4K Dolby Vision and Spatial Audio — completely ad-free, with new releases arriving weekly.",
  },
  {
    question: "How can I watch minna tv?",
    answer:
      "You can stream minna tv on the web right here, as well as through the minna tv app on smart TVs, streaming sticks, tablets, smartphones, and gaming consoles.",
  },
  {
    question: "Can I share minna tv with my family?",
    answer:
      "Yes. A single minna tv subscription can be shared with up to five family members, each with their own personalized watchlist and playback preferences.",
  },
  {
    question: "Are multi-language subtitles and dubbing included?",
    answer:
      "Every Minna Original includes synchronized multi-language subtitles, interactive dual-subtitle transcripts, and immersive Dolby audio tracks at no extra cost.",
  },
];

export default function DevicesAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-black text-[#f5f5f7]">
      {/* Watch Anywhere Device Ecosystem */}
      <section
        id="devices"
        className="max-w-[1060px] mx-auto px-5 sm:px-8 py-20 sm:py-28 border-t border-white/[0.08]"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: appleEase }}
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: -3 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className="w-14 h-14 mx-auto rounded-[16px] bg-gradient-to-b from-white/15 to-white/5 border border-white/20 flex items-center justify-center shadow-xl"
          >
            <Tv className="w-7 h-7 text-[#f5f5f7]" />
          </motion.div>
          <h2 className="text-[32px] sm:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#f5f5f7]">
            Watch minna tv anywhere on the minna tv app.
          </h2>
          <p className="text-[15px] sm:text-[18px] text-[#a1a1a6] leading-relaxed">
            Find the minna tv app on your favorite devices, or stream right from your browser in crisp 4K HDR.
          </p>
          <div className="pt-2">
            <Link
              href="/signin"
              className="inline-flex items-center gap-1 text-[15px] font-medium text-[#2997ff] hover:underline group"
            >
              <span>Get started with a free trial</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>

        <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {devices.map((device, idx) => {
            const Icon = device.icon;
            return (
              <motion.div
                key={device.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: appleEase }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group rounded-2xl bg-[#161617] border border-white/[0.08] p-5 flex flex-col items-center text-center gap-2.5 hover:border-white/25 transition-colors"
              >
                <Icon className="w-7 h-7 text-[#f5f5f7] stroke-[1.6] transition-transform duration-300 group-hover:scale-110" />
                <h3 className="text-[14px] font-semibold text-[#f5f5f7]">
                  {device.name}
                </h3>
                <p className="text-xs text-[#a1a1a6] leading-snug">
                  {device.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Apple-Style Smoothly Animated Q&A Accordion */}
      <section
        id="faq"
        className="max-w-[840px] mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pb-24"
      >
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: appleEase }}
          className="text-[30px] sm:text-[42px] font-bold tracking-[-0.03em] text-center text-[#f5f5f7] mb-10 sm:mb-12"
        >
          Questions? Answers.
        </motion.h2>

        <div className="border-t border-white/[0.12]">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-white/[0.12]">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-[17px] sm:text-[20px] font-semibold tracking-[-0.015em] text-[#f5f5f7] group-hover:text-white transition-colors">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className={`shrink-0 ${isOpen ? "text-[#f5f5f7]" : "text-[#86868b]"}`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: appleEase }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-8 text-[15px] sm:text-base leading-relaxed text-[#b0b0b6]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
