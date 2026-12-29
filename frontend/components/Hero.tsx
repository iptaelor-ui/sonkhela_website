"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-white pt-20 md:pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-8 md:min-h-[85vh] md:grid-cols-2 md:gap-16 md:py-16">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] md:mb-4 md:text-sm text-[#F97316]">
            FAST • SECURE • TRUSTED
          </p>

          <h1 className="text-4xl font-extrabold leading-tight text-[#0B1F4D] md:text-7xl">
            Financial Freedom
            <br />
            <span className="text-[#F97316]">Starts Here.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-gray-600 md:mt-6 md:text-lg md:leading-8">
            Get collateral-backed loans with quick approval, transparent terms,
            and professional service you can trust.
          </p>

          <div className="mt-7 flex gap-3 md:mt-10 md:gap-4">
            <Link href="/#loan-products" className="flex-1 rounded-xl bg-[#0B1F4D] px-6 py-4 text-center font-semibold text-white transition hover:bg-[#142f69] sm:flex-none md:px-8">
              Apply Now
            </Link>
            <Link href="/#how-it-works" className="flex-1 rounded-xl border-2 border-[#F97316] px-6 py-4 text-center font-semibold text-[#F97316] transition hover:bg-[#F97316] hover:text-white sm:flex-none md:px-8">
              How it works
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-gray-600">
            <li>✓ PACRA registered</li>
            <li>✓ Same-day review</li>
            <li>✓ Item returned on repayment</li>
          </ul>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative h-56 w-full overflow-hidden rounded-3xl shadow-2xl sm:h-80 md:h-[550px]">
            <Image
              src="/images/hero.jpg"
              alt="Business Professional"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}