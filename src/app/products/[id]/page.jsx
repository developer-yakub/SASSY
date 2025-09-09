"use client";

import { useState, useEffect } from "react";
import { use } from "react"; // ✅ new hook to unwrap promises
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function ProductDetail({ params }) {
  // ✅ unwrap params
  const unwrappedParams = use(params);
  const productId = Number(unwrappedParams.id);

  // Dummy data
  const products = [
    {
      id: 1,
      name: "Classic Linen Blazer",
      price: "₹6,999",
      description:
        "Tailored from premium linen, this blazer brings timeless sophistication with a modern fit.",
      images: ["/products/blazer1.jpg", "/products/blazer2.jpg"],
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "Beige", hex: "#e4dccf" },
        { name: "Black", hex: "#1a1a1a" },
        { name: "Navy", hex: "#2c3e50" },
      ],
    },
    {
      id: 2,
      name: "Vintage Oxford Shirt",
      price: "₹2,499",
      description: "A timeless Oxford shirt made with premium cotton.",
      images: ["/products/shirt1.jpg", "/products/shirt2.jpg"],
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "White", hex: "#ffffff" },
        { name: "Blue", hex: "#3b5998" },
      ],
    },
    {
      id: 3,
      name: "Tailored Wide-Leg Pants",
      price: "₹4,299",
      description: "A timeless Oxford shirt made with premium cotton.",
      images: ["/products/shirt1.jpg", "/products/shirt2.jpg"],
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "White", hex: "#ffffff" },
        { name: "Blue", hex: "#3b5998" },
        { name: "Beige", hex: "#e4dccf" },
      ],
    },
    {
      id: 4,
      name: "Minimalist Leather Loafers",
      price: "₹7,999",
      description: "A timeless Oxford shirt made with premium cotton.",
      images: ["/products/shirt1.jpg", "/products/shirt2.jpg"],
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "Blue", hex: "#3b5998" },
        { name: "Beige", hex: "#e4dccf" },
      ],
    },
  ];

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  const product = products.find((p) => p.id === productId);

  useEffect(() => {
    if (product) setSelectedImage(product.images[0]);
  }, [product]);

  if (!product) return <p className="p-10">Product not found</p>;

  return (
    <div>
      <div className="mb-10">
        <Navbar />
      </div>
      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16">
          {/* Left: Images */}
          <div>
            <div className="overflow-hidden rounded-2xl bg-gray-200">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-[500px] object-cover"
              />
            </div>

            <div className="flex gap-4 mt-6">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-24 h-24 overflow-hidden rounded-lg border ${
                    selectedImage === img ? "border-black" : "border-gray-200"
                  }`}
                >
                  <img
                    src={img}
                    alt="thumbnail"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-serif tracking-tight text-gray-900">
                {product.name}
              </h1>
              <p className="mt-2 text-xl text-gray-700">{product.price}</p>
            </div>

            {/* Sizes */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Size</h3>
              <div className="flex gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border text-sm ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-300 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Color</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    style={{ backgroundColor: color.hex }}
                    className={`w-10 h-10 rounded-full border ${
                      selectedColor === color.name
                        ? "border-black ring-2 ring-offset-2 ring-black"
                        : "border-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Buttons */}
            <div className="flex gap-4">
              <Button className="px-6 py-3 bg-black text-white rounded-lg flex items-center gap-2">
                <ShoppingBag size={18} /> Add to Cart
              </Button>
              <Button
                variant="outline"
                className="px-6 py-3 border-gray-300 rounded-lg"
              >
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
