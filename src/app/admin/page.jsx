"use client";

import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  collection,
  addDoc,
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { app } from "@/lib/firebase";

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    images: [],
  });
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [imagePreviews, setImagePreviews] = useState([]);

  // Check current user and role
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Check role from Firestore
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          if (userData.role === "admin") {
            setIsAdmin(true);
          } else {
            setIsAdmin(false);
          }
        } else {
          setIsAdmin(false);
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Handle input changes
  const onChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      setForm((prev) => ({ ...prev, images: files }));

      // Generate image previews
      const fileArray = Array.from(files);
      const previews = fileArray.map((file) => URL.createObjectURL(file));
      setImagePreviews(previews);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Upload images and save product
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    setMessage({ type: "", text: "" });

    try {
      const imageUrls = [];
      for (let i = 0; i < form.images.length; i++) {
        const image = form.images[i];
        const imageRef = ref(
          storage,
          `products/${user.uid}/${Date.now()}-${image.name}`
        );
        await uploadBytes(imageRef, image);
        const url = await getDownloadURL(imageRef);
        imageUrls.push(url);
      }

      await addDoc(collection(db, "products"), {
        title: form.title,
        description: form.description,
        price: parseFloat(form.price),
        imageUrls,
        addedBy: user.uid,
        createdAt: new Date(),
      });

      setMessage({ type: "success", text: "Product added successfully!" });
      setForm({ title: "", description: "", price: "", images: [] });
      setImagePreviews([]);
    } catch (error) {
      setMessage({
        type: "error",
        text: "Error uploading product: " + error.message,
      });
    }

    setUploading(false);
  };

  if (loading)
    return (
      <div className="loading-container" aria-live="polite">
        <p>Loading...</p>
      </div>
    );

  if (!isAdmin)
    return (
      <div className="access-denied" aria-live="polite">
        <p>Access Denied. You are not an admin.</p>
      </div>
    );

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard - Add Product</h1>
      <form
        className="product-form"
        onSubmit={handleSubmit}
        aria-label="Add Product Form"
      >
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            name="title"
            placeholder="Enter product title"
            value={form.title}
            onChange={onChange}
            required
            aria-required="true"
            maxLength={100}
            disabled={uploading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Write a brief description"
            value={form.description}
            onChange={onChange}
            required
            aria-required="true"
            rows={4}
            disabled={uploading}
            maxLength={1000}
          />
        </div>
        <div className="form-group-inline">
          <div className="form-group price-group">
            <label htmlFor="price">Price ($)</label>
            <input
              id="price"
              type="number"
              name="price"
              value={form.price}
              onChange={onChange}
              step="0.01"
              min="0"
              required
              aria-required="true"
              disabled={uploading}
              placeholder="0.00"
            />
          </div>
          <div className="form-group images-group">
            <label htmlFor="images">Images</label>
            <input
              id="images"
              type="file"
              name="images"
              onChange={onChange}
              multiple
              accept="image/*"
              required={!form.images.length}
              disabled={uploading}
              aria-required="true"
            />
          </div>
        </div>

        {imagePreviews.length > 0 && (
          <div className="image-preview-container" aria-live="polite">
            <p>Selected Images:</p>
            <div className="image-previews">
              {imagePreviews.map((src, idx) => (
                <img key={idx} src={src} alt={`Preview ${idx + 1}`} />
              ))}
            </div>
          </div>
        )}

        <button type="submit" disabled={uploading} className="btn-submit">
          {uploading ? (
            <>
              <span className="spinner" aria-hidden="true" /> Uploading...
            </>
          ) : (
            "Add Product"
          )}
        </button>
      </form>

      {message.text && (
        <div
          className={`message ${
            message.type === "error" ? "error" : "success"
          }`}
          role="alert"
          aria-live="assertive"
          tabIndex={0}
        >
          {message.text}
          <button
            onClick={() => setMessage({ type: "", text: "" })}
            aria-label="Dismiss message"
            className="dismiss-btn"
          >
            ×
          </button>
        </div>
      )}

      <style jsx>{`
        .dashboard-container {
          max-width: 650px;
          margin: 2rem auto;
          padding: 1.5rem 2rem;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);
          font-family: Arial, sans-serif;
          color: #111;
        }
        h1 {
          text-align: center;
          margin-bottom: 1.5rem;
          font-weight: 700;
          color: #222;
        }
        .product-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
        }
        .form-group-inline {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .price-group {
          flex: 0 0 140px;
        }
        .images-group {
          flex-grow: 1;
        }
        label {
          font-weight: 600;
          margin-bottom: 0.3rem;
          color: #333;
        }
        input[type="text"],
        input[type="number"],
        textarea,
        input[type="file"] {
          padding: 0.5rem 0.75rem;
          border: 1.8px solid #ccc;
          border-radius: 4px;
          font-size: 1rem;
          font-family: inherit;
          transition: border-color 0.2s ease;
          outline-offset: 2px;
        }
        input[type="text"]:focus,
        input[type="number"]:focus,
        textarea:focus,
        input[type="file"]:focus {
          border-color: #007bff;
        }
        textarea {
          resize: vertical;
        }
        .btn-submit {
          padding: 0.6rem 1.4rem;
          font-size: 1.1rem;
          font-weight: 600;
          color: white;
          background-color: #007bff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          align-self: center;
          width: 180px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.5rem;
          transition: background-color 0.3s ease;
        }
        .btn-submit:disabled {
          background-color: #6c757d;
          cursor: not-allowed;
        }
        .btn-submit:hover:not(:disabled) {
          background-color: #0056b3;
        }
        .spinner {
          border: 3px solid rgba(255, 255, 255, 0.5);
          border-top: 3px solid #fff;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          animation: spin 1s linear infinite;
          display: inline-block;
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .image-preview-container {
          margin-top: -0.5rem;
          margin-bottom: 1rem;
        }
        .image-previews {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 0.3rem;
        }
        .image-previews img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          border-radius: 6px;
          border: 1px solid #ddd;
          box-shadow: 0 1px 5px rgb(0 0 0 / 0.1);
          transition: transform 0.2s ease;
        }
        .image-previews img:hover {
          transform: scale(1.1);
          box-shadow: 0 3px 10px rgb(0 0 0 / 0.15);
        }
        .message {
          margin-top: 1.5rem;
          padding: 1rem 1.25rem;
          border-radius: 6px;
          position: relative;
          font-weight: 600;
          user-select: text;
          max-width: 100%;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
        }
        .message.success {
          background-color: #d4edda;
          border: 1px solid #c3e6cb;
          color: #155724;
        }
        .message.error {
          background-color: #f8d7da;
          border: 1px solid #f5c6cb;
          color: #721c24;
        }
        .dismiss-btn {
          position: absolute;
          top: 8px;
          right: 12px;
          background: transparent;
          border: none;
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1;
          color: inherit;
          cursor: pointer;
          padding: 0;
          user-select: none;
        }
        .loading-container,
        .access-denied {
          max-width: 400px;
          margin: 3rem auto;
          font-family: Arial, sans-serif;
          text-align: center;
          color: #555;
          font-size: 1.2rem;
        }
      `}</style>
    </div>
  );
}
