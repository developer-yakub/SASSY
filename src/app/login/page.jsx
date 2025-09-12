"use client";

import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Mail, Lock, User, Chrome } from "lucide-react";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";
import { toast } from "react-toastify";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  // Handle Email/Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      // Fetch user role from Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      const role = userDoc.exists() ? userDoc.data().role : "customer";
      toast.success("Logged in successfully!");
      // Redirect based on role
      router.push(role === "admin" ? "/admin" : "/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Handle Email/Password Signup
  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      // Store user data in Firestore with default role as customer
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        name: name || "Anonymous",
        role: "customer", // Default role for signup
        createdAt: new Date().toISOString(),
      });
      toast.success("Signed up successfully!");
      router.push("/"); // Redirect to homepage for new users (customers)
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Handle Google Login/Signup
  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      // Fetch existing user data or create new if not exists
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        // Store new user data with default role as customer
        await setDoc(
          doc(db, "users", user.uid),
          {
            email: user.email,
            name: user.displayName || "Anonymous",
            role: "customer",
            createdAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }
      // Fetch role after ensuring data exists
      const updatedDoc = await getDoc(doc(db, "users", user.uid));
      const role = updatedDoc.exists() ? updatedDoc.data().role : "customer";
      toast.success("Authenticated with Google successfully!");
      // Redirect based on role
      router.push(role === "admin" ? "/admin" : "/");
    } catch (error) {
      toast.error(error.message);
    }
  };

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
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Email</label>
                  <div className="flex items-center border rounded-lg px-3">
                    <Mail size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      className="border-0 focus-visible:ring-0"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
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
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-gray-900"
                >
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
                  type="button"
                  variant="outline"
                  className="w-full flex items-center gap-2 hover:bg-gray-50"
                  onClick={handleGoogleAuth}
                >
                  <Chrome size={18} /> Continue with Google
                </Button>
              </form>
            </TabsContent>

            {/* Signup Tab */}
            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Full Name</label>
                  <div className="flex items-center border rounded-lg px-3">
                    <User size={18} className="text-gray-400 mr-2" />
                    <Input
                      type="text"
                      placeholder="John Doe"
                      className="border-0 focus-visible:ring-0"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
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
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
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
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-gray-900"
                >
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
                  type="button"
                  variant="outline"
                  className="w-full flex items-center gap-2 hover:bg-gray-50"
                  onClick={handleGoogleAuth}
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
