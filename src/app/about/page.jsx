"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutSection() {
  return (
    <div>
      <Navbar />
      <section className="relative w-full bg-[#fafafa] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-serif tracking-tight text-gray-900 text-center mb-20"
          >
            About <span className="italic">Us</span>
          </motion.h2>

          {/* Section 1: Story */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <h3 className="text-3xl md:text-4xl font-serif text-gray-900">
                Redefining Modern Luxury
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                Luxury today is about timeless quality, quiet confidence, and
                refined details. Our collections embody this philosophy—minimal
                yet powerful, rooted in heritage yet designed for the new
                generation.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                Every piece is crafted with sustainable materials, precision
                tailoring, and a vision to last beyond fleeting trends.
              </p>
              <Button
                variant="outline"
                className="rounded-none border-black text-black hover:bg-black hover:text-white px-8 py-5 text-sm md:text-base"
              >
                Explore Collection
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="/about/about-hero.jpg"
                  alt="Luxury fashion"
                  className="w-full h-[420px] md:h-[520px] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>

          {/* Section 2: Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-32"
          >
            <h3 className="text-3xl md:text-4xl font-serif text-center text-gray-900 mb-16">
              Our Values
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                {
                  title: "Craftsmanship",
                  desc: "Each piece is hand-finished with impeccable attention to detail, ensuring longevity and timeless beauty.",
                  img: "/about/craft.jpg",
                },
                {
                  title: "Sustainability",
                  desc: "We source eco-friendly fabrics and practice ethical production, shaping fashion that respects the planet.",
                  img: "/about/sustain.jpg",
                },
                {
                  title: "Timeless Style",
                  desc: "We design for decades, not seasons—clothing that becomes part of your story, not disposable trends.",
                  img: "/about/style.jpg",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6 space-y-3">
                    <h4 className="text-xl font-serif text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Section 3: Closing Statement */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="text-center max-w-3xl mx-auto space-y-6"
          >
            <h3 className="text-3xl md:text-4xl font-serif text-gray-900">
              More Than Fashion
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              Our journey is not just about creating clothes. It’s about
              cultivating a mindset—a lifestyle that celebrates subtlety,
              elegance, and consciousness. We invite you to be part of this
              movement where modernity meets timelessness.
            </p>
            <Button className="rounded-none bg-black text-white hover:bg-gray-800 px-8 py-5 text-sm md:text-base">
              Discover More
            </Button>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
