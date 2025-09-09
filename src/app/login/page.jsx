"use client";

import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Mail, Lock, User, Chrome } from "lucide-react";
import Footer from "@/components/Footer";

export default function AuthPage() {
  return (
    <div>
      <section className="w-full min-h-screen flex items-center justify-center bg-[#fafafa] px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 border border-gray-100"
        >
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-serif text-gray-900 text-center mb-8">
            Welcome
          </h1>

          {/* Tabs */}
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid grid-cols-2 mb-6 bg-gray-100 rounded-xl p-1">
              <TabsTrigger
                value="login"
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Login
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Sign Up
              </TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login">
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Email</label>
                  <div className="flex items-center border rounded-lg px-3">
                    <Mail size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      className="border-0 focus-visible:ring-0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Password</label>
                  <div className="flex items-center border rounded-lg px-3">
                    <Lock size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="password"
                      placeholder="••••••••"
                      className="border-0 focus-visible:ring-0"
                    />
                  </div>
                </div>

                <Button className="w-full bg-black text-white hover:bg-gray-900">
                  Login
                </Button>

                <div className="relative">
                  <Separator className="my-6" />
                  <p className="absolute top-[-12px] left-1/2 -translate-x-1/2 bg-white px-2 text-xs text-gray-500">
                    OR
                  </p>
                </div>

                {/* Google Login */}
                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2 hover:bg-gray-50"
                >
                  <Chrome size={18} /> Continue with Google
                </Button>
              </form>
            </TabsContent>

            {/* Signup Tab */}
            <TabsContent value="signup">
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Full Name</label>
                  <div className="flex items-center border rounded-lg px-3">
                    <User size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="text"
                      placeholder="John Doe"
                      className="border-0 focus-visible:ring-0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Email</label>
                  <div className="flex items-center border rounded-lg px-3">
                    <Mail size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      className="border-0 focus-visible:ring-0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Password</label>
                  <div className="flex items-center border rounded-lg px-3">
                    <Lock size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="password"
                      placeholder="••••••••"
                      className="border-0 focus-visible:ring-0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">
                    Confirm Password
                  </label>
                  <div className="flex items-center border rounded-lg px-3">
                    <Lock size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="password"
                      placeholder="••••••••"
                      className="border-0 focus-visible:ring-0"
                    />
                  </div>
                </div>

                <Button className="w-full bg-black text-white hover:bg-gray-900">
                  Sign Up
                </Button>

                <div className="relative">
                  <Separator className="my-6" />
                  <p className="absolute top-[-12px] left-1/2 -translate-x-1/2 bg-white px-2 text-xs text-gray-500">
                    OR
                  </p>
                </div>

                {/* Google Signup */}
                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2 hover:bg-gray-50"
                >
                  <Chrome size={18} /> Sign Up with Google
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </motion.div>
      </section>
      <Footer />
    </div>
  );
}
