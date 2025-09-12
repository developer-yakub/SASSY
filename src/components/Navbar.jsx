"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X } from "lucide-react";
import { auth, db } from "@/lib/firebase"; // Import Firebase auth and db
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "react-toastify";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const router = useRouter();

  // Toggle mobile menu
  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);

  // Monitor auth state and fetch user data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Fetch username from Firestore
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            setUsername(userDoc.data().name || "User");
          } else {
            setUsername("User");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUsername("User");
        }
      } else {
        setUser(null);
        setUsername("");
      }
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, []);

  // Handle logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully!");
      router.push("/"); // Redirect to homepage
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-gray-900 mr-10">
            🛒 SASSY
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            <Link href="/products" className="text-gray-700 hover:text-black">
              Products
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-black">
              About
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 justify-center px-4">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full max-w-md px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </Link>

            {/* Conditional Auth Buttons */}
            {user ? (
              <>
                <span className="text-gray-700">Hi: {username}</span>
                <Button variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Button asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
              onClick={toggleMobileMenu}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col p-4 space-y-3">
            <Link href="/products" onClick={toggleMobileMenu}>
              Products
            </Link>
            <Link href="/categories" onClick={toggleMobileMenu}>
              Categories
            </Link>
            <Link href="/deals" onClick={toggleMobileMenu}>
              Deals
            </Link>
            <Link href="/about" onClick={toggleMobileMenu}>
              About
            </Link>
            <input
              type="text"
              placeholder="Search..."
              className="mt-2 px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            {/* Mobile Auth Links */}
            {user ? (
              <Button
                variant="outline"
                onClick={() => {
                  handleLogout();
                  toggleMobileMenu();
                }}
              >
                Logout
              </Button>
            ) : (
              <Link href="/login" onClick={toggleMobileMenu}>
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
