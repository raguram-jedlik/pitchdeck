"use client";

import { motion } from "framer-motion";
import {
  supporters,
  contactInfo,
  close,
  brand,
} from "@/data/jedlikData";

/**
 * Close — black background, single red line, contact list, supporter strip
 * with uploaded Anna Incubator + 4 generated SVG marks for the other
 * supporters.
 */
export default function Footer() {
  return (
    <footer id="site-footer" className="relative bg-ink px-6 py-12 text-paper md:px-10 md:py-16">
      <div className="mx-auto max-w-deck">
        {/* Jedlik logo */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo-cropped.png"
            alt={`${brand.name} logo`}
            className="h-12 w-auto invert"
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="display-lg mt-12 max-w-[18ch] text-paper"
        >
          {close.thanks}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="display-lg mt-3 max-w-[22ch] text-paper"
        >
          {close.lead}{" "}
          <span className="text-red">{close.accent}</span> {close.tail}
        </motion.p>

        {/* Contact */}
        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 grid grid-cols-1 gap-3 border-t border-paper/15 pt-6 text-[15px] md:text-[17px]"
        >
          <li className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <span className="w-36 shrink-0 font-display text-sm font-semibold uppercase tracking-[0.16em] text-paper/60 md:text-base">
              Web
            </span>
            <a
              href={contactInfo.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] min-w-0 items-center break-words text-paper underline-offset-4 hover:underline"
            >
              {contactInfo.website}
            </a>
          </li>
          <li className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <span className="w-36 shrink-0 font-display text-sm font-semibold uppercase tracking-[0.16em] text-paper/60 md:text-base">
              Email
            </span>
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex min-h-[44px] min-w-0 items-center break-words text-paper underline-offset-4 hover:underline"
            >
              {contactInfo.email}
            </a>
          </li>
          <li className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <span className="w-36 shrink-0 font-display text-sm font-semibold uppercase tracking-[0.16em] text-paper/60 md:text-base">
              Phone
            </span>
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
              className="inline-flex min-h-[44px] min-w-0 items-center break-words text-paper underline-offset-4 hover:underline"
            >
              {contactInfo.phone}
            </a>
          </li>
          <li className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <span className="w-36 shrink-0 font-display text-sm font-semibold uppercase tracking-[0.16em] text-paper/60 md:text-base">
              Instagram
            </span>
            <a
              href={`https://${contactInfo.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] min-w-0 items-center break-words text-paper underline-offset-4 hover:underline"
            >
              {contactInfo.instagram}
            </a>
          </li>
          <li className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <span className="w-36 shrink-0 font-display text-sm font-semibold uppercase tracking-[0.16em] text-paper/60 md:text-base">
              LinkedIn
            </span>
            <a
              href={contactInfo.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] min-w-0 items-center break-words text-paper underline-offset-4 hover:underline"
            >
              {contactInfo.linkedin}
            </a>
          </li>
        </motion.ul>

        {/* Supporters — single white strip with uploaded Anna Incubator + 4 SVG marks */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8"
        >
          <p className="eyebrow text-paper/60">Supported by</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-paper/80 md:text-[17px]">
            {supporters.map((s) => (
              <li
                key={s.name}
                className="font-display text-[15px] font-semibold uppercase tracking-[0.16em]"
              >
                {s.name}
              </li>
            ))}
          </ul>
          {/* The white strip — composed of the uploaded Anna Incubator + 4 SVG logos */}
          <div className="mt-4 flex flex-nowrap items-center justify-between gap-x-3 bg-paper px-3 py-3 sm:gap-x-6 sm:px-6 md:justify-center md:gap-x-10">
            {supporters.map((s) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.name}
                src={s.src}
                alt={s.alt}
                className="h-6 w-auto min-w-0 flex-1 object-contain sm:h-8 sm:flex-none md:h-10"
              />
            ))}
          </div>
        </motion.div>

        {/* Colophon */}
        <p className="mt-8 border-t border-paper/15 pt-5 text-sm text-paper/50 md:text-base">
          {brand.name} Private Limited · {brand.year} · Figures are
          forward-looking projections, not commitments.
        </p>
      </div>
    </footer>
  );
}