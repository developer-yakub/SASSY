"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Dummy customer orders data
const orders = [
  {
    id: 1,
    product: {
      title: "Classic Linen Blazer",
      price: "₹6,999",
      image: "/products/blazer.jpg",
    },
    status: "Pending",
    payment: "Paid",
  },
  {
    id: 2,
    product: {
      title: "Vintage Oxford Shirt",
      price: "₹2,499",
      image: "/products/shirt.jpg",
    },
    status: "Delivered",
    payment: "Paid",
  },
  {
    id: 3,
    product: {
      title: "Tailored Wide-Leg Pants",
      price: "₹4,299",
      image: "/products/pants.jpg",
    },
    status: "Pending",
    payment: "Pending",
  },
];

export default function CustomerDashboard() {
  const [filter, setFilter] = useState("All");

  const filteredOrders =
    filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      <div className="mb-8">
        <Navbar />
      </div>
      <section className="w-full min-h-screen bg-[#fafafa] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-8">
            My Orders
          </h1>

          {/* Filter Tabs */}
          <div className="flex gap-4 mb-8">
            {["All", "Pending", "Delivered"].map((status) => (
              <Button
                key={status}
                variant={filter === status ? "default" : "outline"}
                onClick={() => setFilter(status)}
                className="rounded-none px-6 py-3 text-sm md:text-base"
              >
                {status}
              </Button>
            ))}
          </div>

          {/* Orders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOrders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg md:text-xl font-serif">
                      {order.product.title}
                    </CardTitle>
                    <CardDescription className="text-gray-500">
                      {order.product.price}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="w-full h-64 overflow-hidden rounded-b-2xl relative">
                      <img
                        src={order.product.image}
                        alt={order.product.title}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      {/* Status Overlay */}
                      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                        {order.status}
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 text-gray-800 px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                        {order.payment}
                      </div>
                    </div>
                  </CardContent>
                  <div className="p-4 flex justify-end">
                    <Button
                      variant="outline"
                      className="rounded-none px-4 py-2 text-sm md:text-base"
                    >
                      View Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
