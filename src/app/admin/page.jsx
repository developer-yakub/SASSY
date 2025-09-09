// // "use client";

// // import { useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// // import { Trash, Edit, Plus } from "lucide-react";
// // import { motion } from "framer-motion";

// // // Dummy data
// // const initialOrders = [
// //   {
// //     id: 1,
// //     product: {
// //       title: "Classic Linen Blazer",
// //       price: "₹6,999",
// //       image: "/products/blazer.jpg",
// //     },
// //     status: "Pending",
// //     payment: "Paid",
// //     screenshot: "/proofs/blazer-payment.jpg",
// //   },
// //   {
// //     id: 2,
// //     product: {
// //       title: "Vintage Oxford Shirt",
// //       price: "₹2,499",
// //       image: "/products/shirt.jpg",
// //     },
// //     status: "Delivered",
// //     payment: "Paid",
// //     screenshot: "/proofs/shirt-payment.jpg",
// //   },
// // ];

// // const initialProducts = [
// //   {
// //     id: 1,
// //     title: "Classic Linen Blazer",
// //     price: "₹6,999",
// //     description: "Tailored linen blazer for timeless style.",
// //     images: ["/products/blazer.jpg"],
// //   },
// //   {
// //     id: 2,
// //     title: "Vintage Oxford Shirt",
// //     price: "₹2,499",
// //     description: "Premium cotton Oxford shirt.",
// //     images: ["/products/shirt.jpg"],
// //   },
// // ];

// // export default function AdminDashboard() {
// //   const [orders, setOrders] = useState(initialOrders);
// //   const [products, setProducts] = useState(initialProducts);
// //   const [editingProduct, setEditingProduct] = useState(null);
// //   const [addingProduct, setAddingProduct] = useState(false);

// //   // Update order status
// //   const updateOrderStatus = (id, newStatus) => {
// //     setOrders((prev) =>
// //       prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
// //     );
// //   };

// //   // Delete product
// //   const deleteProduct = (id) => {
// //     setProducts((prev) => prev.filter((p) => p.id !== id));
// //   };

// //   // Save edited product
// //   const saveProduct = (updatedProduct) => {
// //     if (editingProduct) {
// //       setProducts((prev) =>
// //         prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
// //       );
// //       setEditingProduct(null);
// //     } else {
// //       setProducts((prev) => [...prev, { ...updatedProduct, id: Date.now() }]);
// //       setAddingProduct(false);
// //     }
// //   };

// //   return (
// //     <section className="w-full min-h-screen bg-[#fafafa] p-8">
// //       <h1 className="text-4xl font-serif mb-8 text-gray-900">
// //         Admin Dashboard
// //       </h1>

// //       <Tabs defaultValue="orders" className="space-y-8">
// //         <TabsList>
// //           <TabsTrigger value="orders">Orders</TabsTrigger>
// //           <TabsTrigger value="products">Products</TabsTrigger>
// //         </TabsList>

// //         {/* Orders Tab */}
// //         <TabsContent value="orders">
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //             {orders.map((order) => (
// //               <motion.div
// //                 key={order.id}
// //                 initial={{ opacity: 0, y: 20 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.5 }}
// //               >
// //                 <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative">
// //                   <CardHeader className="p-4">
// //                     <CardTitle className="text-lg font-serif">
// //                       {order.product.title}
// //                     </CardTitle>
// //                     <p className="text-gray-600">{order.product.price}</p>
// //                   </CardHeader>
// //                   <CardContent className="p-0">
// //                     <div className="relative h-48 w-full overflow-hidden rounded-b-2xl">
// //                       <img
// //                         src={order.product.image}
// //                         alt={order.product.title}
// //                         className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
// //                       />
// //                       <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
// //                         {order.status}
// //                       </div>
// //                       <div className="absolute top-2 right-2 bg-white/90 text-gray-800 px-2 py-1 rounded-full text-xs">
// //                         {order.payment}
// //                       </div>
// //                     </div>
// //                     {order.screenshot && (
// //                       <div className="mt-2 text-sm text-gray-500">
// //                         Payment Proof:{" "}
// //                         <a
// //                           href={order.screenshot}
// //                           target="_blank"
// //                           rel="noopener noreferrer"
// //                           className="underline hover:text-gray-900"
// //                         >
// //                           View Screenshot
// //                         </a>
// //                       </div>
// //                     )}
// //                   </CardContent>
// //                   <div className="flex gap-2 p-4">
// //                     {["Pending", "Delivered", "Paid"].map((status) => (
// //                       <Button
// //                         key={status}
// //                         size="sm"
// //                         variant="outline"
// //                         onClick={() => updateOrderStatus(order.id, status)}
// //                         className={`rounded-none ${
// //                           order.status === status ? "bg-black text-white" : ""
// //                         }`}
// //                       >
// //                         {status}
// //                       </Button>
// //                     ))}
// //                   </div>
// //                 </Card>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </TabsContent>

// //         {/* Products Tab */}
// //         <TabsContent value="products">
// //           <div className="flex justify-end mb-4">
// //             <Button
// //               size="sm"
// //               onClick={() => setAddingProduct(true)}
// //               className="flex items-center gap-2 rounded-none"
// //             >
// //               <Plus size={16} /> Add New Product
// //             </Button>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //             {products.map((product) => (
// //               <Card
// //                 key={product.id}
// //                 className="rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative"
// //               >
// //                 <CardHeader className="p-4 flex justify-between items-start">
// //                   <CardTitle className="text-lg font-serif">
// //                     {product.title}
// //                   </CardTitle>
// //                   <div className="flex gap-2">
// //                     <Button
// //                       size="icon"
// //                       variant="outline"
// //                       onClick={() => setEditingProduct(product)}
// //                     >
// //                       <Edit size={16} />
// //                     </Button>
// //                     <Button
// //                       size="icon"
// //                       variant="outline"
// //                       onClick={() => deleteProduct(product.id)}
// //                     >
// //                       <Trash size={16} />
// //                     </Button>
// //                   </div>
// //                 </CardHeader>
// //                 <CardContent className="p-0">
// //                   <div className="h-48 w-full overflow-hidden rounded-b-2xl">
// //                     <img
// //                       src={product.images[0]}
// //                       alt={product.title}
// //                       className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
// //                     />
// //                   </div>
// //                   <p className="p-4 text-gray-600">{product.price}</p>
// //                 </CardContent>
// //               </Card>
// //             ))}
// //           </div>

// //           {/* Edit / Add Product Form */}
// //           {(editingProduct || addingProduct) && (
// //             <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
// //               <Card className="w-full max-w-lg p-6 rounded-2xl relative">
// //                 <h2 className="text-2xl font-serif mb-4">
// //                   {editingProduct ? "Edit Product" : "Add Product"}
// //                 </h2>
// //                 <form
// //                   onSubmit={(e) => {
// //                     e.preventDefault();
// //                     const form = e.target;
// //                     const updated = {
// //                       id: editingProduct?.id || Date.now(),
// //                       title: form.title.value,
// //                       price: form.price.value,
// //                       description: form.description.value,
// //                       images: form.images.value.split(",").map((i) => i.trim()),
// //                     };
// //                     saveProduct(updated);
// //                   }}
// //                   className="space-y-4"
// //                 >
// //                   <input
// //                     name="title"
// //                     defaultValue={editingProduct?.title || ""}
// //                     placeholder="Title"
// //                     className="w-full border rounded-md p-2"
// //                     required
// //                   />
// //                   <input
// //                     name="price"
// //                     defaultValue={editingProduct?.price || ""}
// //                     placeholder="Price"
// //                     className="w-full border rounded-md p-2"
// //                     required
// //                   />
// //                   <textarea
// //                     name="description"
// //                     defaultValue={editingProduct?.description || ""}
// //                     placeholder="Description"
// //                     className="w-full border rounded-md p-2"
// //                     required
// //                   />
// //                   <input
// //                     name="images"
// //                     defaultValue={editingProduct?.images?.join(",") || ""}
// //                     placeholder="Image URLs (comma separated)"
// //                     className="w-full border rounded-md p-2"
// //                     required
// //                   />
// //                   <div className="flex justify-end gap-2">
// //                     <Button
// //                       type="button"
// //                       variant="outline"
// //                       onClick={() => {
// //                         setEditingProduct(null);
// //                         setAddingProduct(false);
// //                       }}
// //                     >
// //                       Cancel
// //                     </Button>
// //                     <Button type="submit" className="rounded-none">
// //                       Save
// //                     </Button>
// //                   </div>
// //                 </form>
// //               </Card>
// //             </div>
// //           )}
// //         </TabsContent>
// //       </Tabs>
// //     </section>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Button } from "@/components/ui/button";
// import { Trash2, Edit, Plus } from "lucide-react";
// import { AnimatePresence, motion } from "framer-motion";

// export default function AdminDashboard() {
//   const [orders, setOrders] = useState([
//     {
//       id: 1,
//       product: {
//         name: "Classic Linen Blazer",
//         price: "₹6,999",
//         image: "/products/blazer.jpg",
//       },
//       screenshot: "/screenshots/payment1.jpg",
//       status: "Pending",
//       payment: "Pending",
//       date: "2025-09-10",
//     },
//     {
//       id: 2,
//       product: {
//         name: "Vintage Oxford Shirt",
//         price: "₹2,499",
//         image: "/products/shirt.jpg",
//       },
//       screenshot: "/screenshots/payment2.jpg",
//       status: "Delivered",
//       payment: "Paid",
//       date: "2025-09-08",
//     },
//   ]);

//   const [products, setProducts] = useState([
//     {
//       id: 1,
//       name: "Classic Linen Blazer",
//       price: "₹6,999",
//       description: "Timeless linen blazer",
//       image: "/products/blazer.jpg",
//     },
//     {
//       id: 2,
//       name: "Vintage Oxford Shirt",
//       price: "₹2,499",
//       description: "Premium Oxford shirt",
//       image: "/products/shirt.jpg",
//     },
//   ]);

//   const handleOrderUpdate = (id, field, value) => {
//     setOrders((prev) =>
//       prev.map((order) =>
//         order.id === id ? { ...order, [field]: value } : order
//       )
//     );
//   };

//   const handleDeleteProduct = (id) => {
//     setProducts((prev) => prev.filter((p) => p.id !== id));
//   };

//   const handleAddProduct = () => {
//     const newProduct = {
//       id: Date.now(),
//       name: "New Product",
//       price: "₹0",
//       description: "Description",
//       image: "",
//     };
//     setProducts((prev) => [newProduct, ...prev]);
//   };

//   return (
//     <section className="w-full px-6 py-12 bg-[#fafafa] min-h-screen">
//       <h1 className="text-4xl font-serif mb-8">Admin Dashboard</h1>

//       <Tabs defaultValue="orders" className="space-y-6">
//         <TabsList>
//           <TabsTrigger value="orders">Orders</TabsTrigger>
//           <TabsTrigger value="products">Products</TabsTrigger>
//         </TabsList>

//         {/* Orders Tab */}
//         <TabsContent value="orders">
//           <div className="overflow-x-auto">
//             <table className="min-w-full text-left border border-gray-200 rounded-xl">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="px-4 py-2">Order ID</th>
//                   <th className="px-4 py-2">Product</th>
//                   <th className="px-4 py-2">Title</th>
//                   <th className="px-4 py-2">Price</th>
//                   <th className="px-4 py-2">Screenshot</th>
//                   <th className="px-4 py-2">Payment</th>
//                   <th className="px-4 py-2">Status</th>
//                   <th className="px-4 py-2">Date</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {orders
//                   .sort((a, b) => {
//                     // Pending & not paid first
//                     if (
//                       a.status === "Pending" &&
//                       a.payment === "Pending" &&
//                       !(b.status === "Pending" && b.payment === "Pending")
//                     )
//                       return -1;
//                     if (
//                       b.status === "Pending" &&
//                       b.payment === "Pending" &&
//                       !(a.status === "Pending" && a.payment === "Pending")
//                     )
//                       return 1;
//                     return new Date(b.date) - new Date(a.date);
//                   })
//                   .map((order) => (
//                     <tr key={order.id}>
//                       <td className="px-4 py-2">{order.id}</td>
//                       <td className="px-4 py-2 w-20">
//                         <img
//                           src={order.product.image}
//                           alt={order.product.name}
//                           className="w-16 h-16 object-cover rounded-lg"
//                         />
//                       </td>
//                       <td className="px-4 py-2">{order.product.name}</td>
//                       <td className="px-4 py-2">{order.product.price}</td>
//                       <td className="px-4 py-2">
//                         <a
//                           href={order.screenshot}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="text-blue-600 hover:underline"
//                         >
//                           View
//                         </a>
//                       </td>
//                       <td className="px-4 py-2">
//                         <select
//                           value={order.payment}
//                           onChange={(e) =>
//                             handleOrderUpdate(
//                               order.id,
//                               "payment",
//                               e.target.value
//                             )
//                           }
//                           className="border px-2 py-1 rounded"
//                         >
//                           <option>Paid</option>
//                           <option>Pending</option>
//                         </select>
//                       </td>
//                       <td className="px-4 py-2">
//                         <select
//                           value={order.status}
//                           onChange={(e) =>
//                             handleOrderUpdate(
//                               order.id,
//                               "status",
//                               e.target.value
//                             )
//                           }
//                           className="border px-2 py-1 rounded"
//                         >
//                           <option>Delivered</option>
//                           <option>Pending</option>
//                         </select>
//                       </td>
//                       <td className="px-4 py-2">{order.date}</td>
//                     </tr>
//                   ))}
//               </tbody>
//             </table>
//           </div>
//         </TabsContent>

//         {/* Products Tab */}
//         <TabsContent value="products">
//           <div className="flex justify-end mb-4">
//             <Button
//               className="flex items-center gap-2"
//               onClick={handleAddProduct}
//             >
//               <Plus size={18} /> Add Product
//             </Button>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {products.map((product) => (
//               <motion.div
//                 key={product.id}
//                 className="relative bg-white rounded-xl shadow p-4"
//                 whileHover={{ scale: 1.03 }}
//               >
//                 <div className="absolute top-2 right-2 flex gap-2">
//                   <button
//                     onClick={() => handleDeleteProduct(product.id)}
//                     className="text-red-600"
//                   >
//                     <Trash2 />
//                   </button>
//                   <button className="text-blue-600">
//                     <Edit />
//                   </button>
//                 </div>

//                 <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
//                   {product.image ? (
//                     <img
//                       src={product.image}
//                       alt={product.name}
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="text-gray-500">Upload Image</div>
//                   )}
//                 </div>

//                 <h3 className="mt-4 text-lg font-medium">{product.name}</h3>
//                 <p className="text-gray-600">{product.price}</p>
//                 <p className="text-sm text-gray-500">{product.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </TabsContent>
//       </Tabs>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Trash2, Edit, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([
    {
      id: 1,
      product: {
        name: "Classic Linen Blazer",
        price: "₹6,999",
        image: "/products/blazer.jpg",
      },
      screenshot: "/screenshots/payment1.jpg",
      status: "Pending",
      payment: "Pending",
      date: "2025-09-10",
    },
    {
      id: 2,
      product: {
        name: "Vintage Oxford Shirt",
        price: "₹2,499",
        image: "/products/shirt.jpg",
      },
      screenshot: "/screenshots/payment2.jpg",
      status: "Delivered",
      payment: "Paid",
      date: "2025-09-08",
    },
  ]);

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Classic Linen Blazer",
      price: "₹6,999",
      description: "Timeless linen blazer",
      image: "/products/blazer.jpg",
    },
    {
      id: 2,
      name: "Vintage Oxford Shirt",
      price: "₹2,499",
      description: "Premium Oxford shirt",
      image: "/products/shirt.jpg",
    },
  ]);

  const [activeForm, setActiveForm] = useState(null); // { type: "add" | "edit", product: {...} }

  const handleOrderUpdate = (id, field, value) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, [field]: value } : o))
    );
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const openAddForm = () => {
    setActiveForm({
      type: "add",
      product: { name: "", price: "", description: "", image: "" },
    });
  };

  const openEditForm = (product) => {
    setActiveForm({ type: "edit", product: { ...product } });
  };

  const handleFormChange = (field, value) => {
    setActiveForm((prev) => ({
      ...prev,
      product: { ...prev.product, [field]: value },
    }));
  };

  const handleFormSubmit = () => {
    if (activeForm.type === "add") {
      const newProduct = { ...activeForm.product, id: Date.now() };
      setProducts((prev) => [newProduct, ...prev]);
    } else if (activeForm.type === "edit") {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === activeForm.product.id ? activeForm.product : p
        )
      );
    }
    setActiveForm(null);
  };

  return (
    <section className="w-full px-6 py-12 bg-[#fafafa] min-h-screen">
      <h1 className="text-4xl font-serif mb-8">Admin Dashboard</h1>

      <Tabs defaultValue="orders" className="space-y-6">
        <TabsList>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
        </TabsList>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border border-gray-200 rounded-xl">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2">Order ID</th>
                  <th className="px-4 py-2">Product</th>
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Price</th>
                  <th className="px-4 py-2">Screenshot</th>
                  <th className="px-4 py-2">Payment</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders
                  .sort((a, b) => {
                    if (
                      a.status === "Pending" &&
                      a.payment === "Pending" &&
                      !(b.status === "Pending" && b.payment === "Pending")
                    )
                      return -1;
                    if (
                      b.status === "Pending" &&
                      b.payment === "Pending" &&
                      !(a.status === "Pending" && a.payment === "Pending")
                    )
                      return 1;
                    return new Date(b.date) - new Date(a.date);
                  })
                  .map((order) => (
                    <tr key={order.id}>
                      <td className="px-4 py-2">{order.id}</td>
                      <td className="px-4 py-2 w-20">
                        <img
                          src={order.product.image}
                          alt={order.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      </td>
                      <td className="px-4 py-2">{order.product.name}</td>
                      <td className="px-4 py-2">{order.product.price}</td>
                      <td className="px-4 py-2">
                        <a
                          href={order.screenshot}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View
                        </a>
                      </td>
                      <td className="px-4 py-2">
                        <select
                          value={order.payment}
                          onChange={(e) =>
                            handleOrderUpdate(
                              order.id,
                              "payment",
                              e.target.value
                            )
                          }
                          className="border px-2 py-1 rounded"
                        >
                          <option>Paid</option>
                          <option>Pending</option>
                        </select>
                      </td>
                      <td className="px-4 py-2">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleOrderUpdate(
                              order.id,
                              "status",
                              e.target.value
                            )
                          }
                          className="border px-2 py-1 rounded"
                        >
                          <option>Delivered</option>
                          <option>Pending</option>
                        </select>
                      </td>
                      <td className="px-4 py-2">{order.date}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Products Tab */}
        <TabsContent value="products">
          <div className="flex justify-end mb-4">
            <Button className="flex items-center gap-2" onClick={openAddForm}>
              <Plus size={18} /> Add Product
            </Button>
          </div>

          {/* Add/Edit Product Form */}
          <AnimatePresence>
            {activeForm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white p-6 rounded-xl shadow-lg mb-6"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-medium">
                    {activeForm.type === "add" ? "Add Product" : "Edit Product"}
                  </h2>
                  <button onClick={() => setActiveForm(null)}>
                    <X />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block mb-1 font-medium">Name</label>
                    <input
                      type="text"
                      value={activeForm.product.name}
                      onChange={(e) => handleFormChange("name", e.target.value)}
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">Price</label>
                    <input
                      type="text"
                      value={activeForm.product.price}
                      onChange={(e) =>
                        handleFormChange("price", e.target.value)
                      }
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">
                      Description
                    </label>
                    <textarea
                      value={activeForm.product.description}
                      onChange={(e) =>
                        handleFormChange("description", e.target.value)
                      }
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">Image URL</label>
                    <div className="w-full h-48 border border-gray-300 rounded flex items-center justify-center cursor-pointer">
                      {activeForm.product.image ? (
                        <img
                          src={activeForm.product.image}
                          alt="Preview"
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <span className="text-gray-400">Click to add URL</span>
                      )}
                    </div>
                    <input
                      type="text"
                      value={activeForm.product.image}
                      onChange={(e) =>
                        handleFormChange("image", e.target.value)
                      }
                      placeholder="Paste image URL here"
                      className="mt-2 w-full border px-3 py-2 rounded"
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <Button onClick={handleFormSubmit}>
                    {activeForm.type === "add" ? "Add Product" : "Save Changes"}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <motion.div
                key={product.id}
                className="relative bg-white rounded-xl shadow p-4"
                whileHover={{ scale: 1.03 }}
              >
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="text-red-600"
                  >
                    <Trash2 />
                  </button>
                  <button
                    onClick={() => openEditForm(product)}
                    className="text-blue-600"
                  >
                    <Edit />
                  </button>
                </div>

                <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-gray-500">Upload Image</div>
                  )}
                </div>

                <h3 className="mt-4 text-lg font-medium">{product.name}</h3>
                <p className="text-gray-600">{product.price}</p>
                <p className="text-sm text-gray-500">{product.description}</p>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
