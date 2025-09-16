import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AddDestination() {
  const [formData, setFormData] = useState({
    backImage: "",
    location: "",
    city: "",
    description: "",
    overviewImage: "",
    popularSpots: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/destinations/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage(
          '<div class="alert alert-success">✅ Destination added successfully!</div>'
        );
        setFormData({
          backImage: "",
          location: "",
          city: "",
          description: "",
          overviewImage: "",
          popularSpots: "",
        });
      } else {
        const err = await response.json();
        throw new Error(err.message || "Failed to add destination");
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
            <h2 className="mb-4 text-center text-primary">
              Add Destination Details
            </h2>
            <form id="destinationForm" onSubmit={handleSubmit}>
              {/* Background Image */}
              <div className="mb-3">
                <label htmlFor="backImage" className="form-label fw-semibold">
                  🌄 Background Image URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="backImage"
                  placeholder="Enter image URL"
                  value={formData.backImage}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Location & City (Side by Side) */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="location" className="form-label fw-semibold">
                    📍 Location
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="location"
                    placeholder="Enter location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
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
              </div>

              {/* Description */}
              <div className="mb-3">
                <label htmlFor="description" className="form-label fw-semibold">
                  📝 Description
                </label>
                <textarea
                  className="form-control"
                  id="description"
                  rows="3"
                  placeholder="Enter a short description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* Overview Image */}
              <div className="mb-3">
                <label
                  htmlFor="overviewImage"
                  className="form-label fw-semibold"
                >
                  🖼️ Overview Image URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="overviewImage"
                  placeholder="Enter image URL"
                  value={formData.overviewImage}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Popular Spots */}
              <div className="mb-3">
                <label
                  htmlFor="popularSpots"
                  className="form-label fw-semibold"
                >
                  ⭐ Popular Spots
                </label>
                <textarea
                  className="form-control"
                  id="popularSpots"
                  rows="2"
                  placeholder="List popular spots, separated by commas"
                  value={formData.popularSpots}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="d-grid mt-4">
                <button type="submit" className="btn btn-primary btn-lg">
                  💾 Save Destination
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
