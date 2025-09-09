"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div>
      <Navbar />
      <section className="w-full bg-[#fafafa] min-h-screen py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 space-y-24">
          {/* Page Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-gray-900">
              Contact Us
            </h1>
            <p className="mt-4 text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
              Whether you’re curious about our collections, need support, or
              want to collaborate — we’re here to help.
            </p>
          </motion.div>

          {/* Contact Form + Info */}
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-black text-sm"
                ></textarea>
              </div>

              <Button className="px-6 py-3 bg-black text-white rounded-lg">
                Send Message
              </Button>
            </motion.form>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-serif text-gray-900">Our Studio</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                SASSY House of Minimal Luxury 12th Floor, Orion Towers
                Hyderabad, India
              </p>

              <p className="text-gray-600 text-sm">
                Email: <span className="text-black">support@sassy.com</span>
              </p>
              <p className="text-gray-600 text-sm">
                Phone: <span className="text-black">+91 98765 43210</span>
              </p>
            </motion.div>
          </div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-serif text-gray-900 text-center mb-8">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-gray-900 font-medium">
                  Do you ship internationally?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-gray-600">
                  Yes, we ship worldwide. Shipping times and charges vary
                  depending on your location.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-gray-900 font-medium">
                  What is your return policy?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-gray-600">
                  We accept returns within 14 days of delivery. Items must be
                  unused and in their original packaging.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-gray-900 font-medium">
                  How can I track my order?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-gray-600">
                  Once your order is shipped, you’ll receive a tracking link via
                  email to monitor its journey.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-gray-900 font-medium">
                  Do you offer custom tailoring?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-gray-600">
                  Yes, selected items can be custom-tailored. Please reach out
                  via our contact form for details.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
