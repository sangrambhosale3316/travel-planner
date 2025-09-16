import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AddHotel() {
  const [formData, setFormData] = useState({
    ratings: "",
    imageUrl: "",
    hotelName: "",
    rent: "",
    city: "",
    phone: "",
    email: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const validateForm = () => {
    const { rent, phone, email } = formData;

    // Rent should be a number
    if (isNaN(rent) || rent <= 0) {
      setMessage(
        '<div class="alert alert-danger">❌ Rent should be a positive number</div>'
      );
      return false;
    }

    // Phone should be 10 digits
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      setMessage(
        '<div class="alert alert-danger">❌ Phone number should be 10 digits</div>'
      );
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage(
        '<div class="alert alert-danger">❌ Please enter a valid email address</div>'
      );
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await fetch("http://localhost:8080/hotels/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          rent: parseFloat(formData.rent), // convert rent to number
        }),
      });

      if (response.ok) {
        setMessage(
          '<div class="alert alert-success">✅ Hotel added successfully!</div>'
        );
        setFormData({
          ratings: "",
          imageUrl: "",
          hotelName: "",
          rent: "",
          city: "",
          phone: "",
          email: "",
        });
      } else {
        const err = await response.json();
        throw new Error(err.message || "Failed to add hotel");
      }
    } catch (error) {
      setMessage(`<div class="alert alert-danger">❌ ${error.message}</div>`);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 pt-4">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="container my-5 flex-grow-1">
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-5">
            <h2 className="mb-4 text-center text-primary">Add Hotel Details</h2>
            <form id="hotelForm" onSubmit={handleSubmit}>
              {/* Ratings */}
              <div className="mb-3">
                <label htmlFor="ratings" className="form-label fw-semibold">
                  ⭐ Ratings
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="ratings"
                  placeholder="Enter ratings (e.g., 4.5)"
                  value={formData.ratings}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Hotel Name */}
              <div className="mb-3">
                <label htmlFor="hotelName" className="form-label fw-semibold">
                  🏨 Hotel Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="hotelName"
                  placeholder="Enter hotel name"
                  value={formData.hotelName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Image URL */}
              <div className="mb-3">
                <label htmlFor="imageUrl" className="form-label fw-semibold">
                  🖼️ Image URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="imageUrl"
                  placeholder="Enter image URL or base64 string"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Rent */}
              <div className="mb-3">
                <label htmlFor="rent" className="form-label fw-semibold">
                  💰 Rent
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="rent"
                  placeholder="Enter rent per night"
                  value={formData.rent}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* City */}
              <div className="mb-3">
                <label htmlFor="city" className="form-label fw-semibold">
                  🏙️ City
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="city"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label htmlFor="phone" className="form-label fw-semibold">
                  📞 Phone
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="phone"
                  placeholder="Enter 10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">
                  📧 Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="d-grid mt-4">
                <button type="submit" className="btn btn-primary btn-lg">
                  💾 Save Hotel
                </button>
              </div>
            </form>

            {/* Success/Failure Message */}
            <div
              id="message"
              className="mt-3"
              dangerouslySetInnerHTML={{ __html: message }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
