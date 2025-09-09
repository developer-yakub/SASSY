"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Classic Linen Blazer",
    price: "₹6,999",
    image: "/products/blazer.jpg",
  },
  {
    id: 2,
    name: "Vintage Oxford Shirt",
    price: "₹2,499",
    image: "/products/shirt.jpg",
  },
  {
    id: 3,
    name: "Tailored Wide-Leg Pants",
    price: "₹4,299",
    image: "/products/pants.jpg",
  },
  {
    id: 4,
    name: "Minimalist Leather Loafers",
    price: "₹7,999",
    image: "/products/shoes.jpg",
  },
];

export default function ProductsPage() {
  return (
    <div>
      <Navbar />
      <section className="w-full bg-[#fafafa] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-gray-900">
              All Products
            </h2>
            <Button
              variant="outline"
              className="rounded-none border-black text-black hover:bg-black hover:text-white px-6 py-4 text-sm md:text-base"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Cart
            </Button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-12">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group relative block"
              >
                {/* Image */}
                <div className="overflow-hidden rounded-xl bg-gray-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[300px] sm:h-[300px] md:h-[320px] lg:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Info */}
                <div className="mt-3 space-y-1 text-center sm:text-left">
                  <h3 className="text-sm sm:text-base font-medium text-gray-900">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {product.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
