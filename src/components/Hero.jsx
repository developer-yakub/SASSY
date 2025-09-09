"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center bg-[#f9f9f7] overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f9f9f7] to-[#fffaf6] opacity-80 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/texture-paper.png')] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-12 gap-6 items-center relative z-10">
        {/* Left - Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:col-span-6 space-y-6 md:space-y-8 z-20"
        >
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-gray-900">
            Timeless Style,
            <br />
            <span className="text-gray-700">Redefined for All Ages</span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-md">
            Discover elevated essentials and old-money classics crafted for a
            new generation. Minimal, refined, and unapologetically modern.
          </p>

          <div className="flex gap-4 mt-4">
            <Button
              asChild
              size="lg"
              className="rounded-none bg-black text-white hover:bg-black/90 px-8 py-6 text-base shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <Link href="/collections">Explore Collection</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none border-black text-black hover:bg-gray-100 px-8 py-6 text-base shadow hover:scale-105 transition-transform duration-300"
            >
              <Link href="/lookbook">View Lookbook</Link>
            </Button>
          </div>
        </motion.div>

        {/* Right - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:col-span-6 relative w-full h-[450px] md:h-[550px] rounded-2xl overflow-hidden cursor-pointer group"
        >
          <motion.img
            src="/products/blazer.jpg"
            alt="Hero Product"
            className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
            whileHover={{ scale: 1.08 }}
          />
          {/* Overlay CTA on hover */}
          <motion.div
            className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-2xl"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Button className="bg-white text-black px-6 py-3 rounded-none hover:bg-gray-100">
              Shop Now
            </Button>
          </motion.div>
        </motion.div>

        {/* Decorative floating shapes */}
        <div className="absolute top-10 left-1/4 w-24 h-24 bg-gradient-to-tr from-black/10 to-gray-200 rounded-full blur-3xl animate-pulse pointer-events-none" />
        <div className="absolute bottom-20 right-1/3 w-32 h-32 bg-gradient-to-tr from-gray-300/20 to-black/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
      </div>
    </section>
  );
}
