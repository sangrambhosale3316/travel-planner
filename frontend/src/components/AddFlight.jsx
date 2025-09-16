import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AddFlight() {
  const [formData, setFormData] = useState({
    flightName: "",
    fromCity: "",
    toCity: "",
    departureTime: "",
    arrivalTime: "",
    economyPrice: "",
    premiumEconomyPrice: "",
    businessPrice: "",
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
      const response = await axios.post("http://localhost:8080/flights/", {
        flightName: formData.flightName,
        fromCity: formData.fromCity,
        toCity: formData.toCity,
        departureTime: formData.departureTime,
        arrivalTime: formData.arrivalTime,
        economyPrice: formData.economyPrice,
        premiumEconomyPrice: formData.premiumEconomyPrice,
        businessPrice: formData.businessPrice,
      });

      if (response.status === 201) {
        setMessage(
          '<div class="alert alert-success">✅ Flight details added successfully!</div>'
        );
        setFormData({
          flightName: "",
          fromCity: "",
          toCity: "",
          departureTime: "",
          arrivalTime: "",
          economyPrice: "",
          premiumEconomyPrice: "",
          businessPrice: "",
        });
      }
    } catch (error) {
      const errMsg =
        error.response?.data || error.message || "Failed to add flight details";
      setMessage(`<div class="alert alert-danger">❌ ${errMsg}</div>`);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 pt-4">
      <Navbar />

      <div className="container my-5 flex-grow-1">
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-5">
            <h2 className="mb-4 text-center text-primary">
              🛫 Add Flight Details
            </h2>
            <form id="flightForm" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="flightName" className="form-label fw-semibold">
                  ✈️ Flight Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="flightName"
                  placeholder="Enter flight name (e.g., Air India 302)"
                  value={formData.flightName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="fromCity" className="form-label fw-semibold">
                    🏙️ From
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="fromCity"
                    placeholder="Origin city (e.g., Mumbai)"
                    value={formData.fromCity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="toCity" className="form-label fw-semibold">
                    🏙️ To
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="toCity"
                    placeholder="Destination city (e.g., Delhi)"
                    value={formData.toCity}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label
                    htmlFor="departureTime"
                    className="form-label fw-semibold"
                  >
                    🛫 Departure Time
                  </label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    id="departureTime"
                    value={formData.departureTime}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label
                    htmlFor="arrivalTime"
                    className="form-label fw-semibold"
                  >
                    🛬 Arrival Time
                  </label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    id="arrivalTime"
                    value={formData.arrivalTime}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label
                    htmlFor="economyPrice"
                    className="form-label fw-semibold"
                  >
                    💰 Economy Price
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="economyPrice"
                    placeholder="Enter Economy Price"
                    value={formData.economyPrice}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label
                    htmlFor="premiumEconomyPrice"
                    className="form-label fw-semibold"
                  >
                    💸 Premium Economy Price
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="premiumEconomyPrice"
                    placeholder="Enter Premium Economy Price"
                    value={formData.premiumEconomyPrice}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label
                    htmlFor="businessPrice"
                    className="form-label fw-semibold"
                  >
                    🏢 Business Price
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="businessPrice"
                    placeholder="Enter Business Price"
                    value={formData.businessPrice}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="d-grid mt-4">
                <button type="submit" className="btn btn-primary btn-lg">
                  💾 Save Flight Details
                </button>
              </div>
            </form>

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
