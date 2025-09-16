import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PlanTrip = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    city: "",
    startDate: "",
    endDate: "",
    travelType: "",
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCity = localStorage.getItem("selectedCity");

    setFormData((prev) => ({
      ...prev,
      city: savedCity || "",
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // update formData state
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Save to localStorage
    if (name === "city") {
      localStorage.setItem("selectedCity", value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Redirect with all form data as query params
    navigate(
      `/explore-destination?city=${formData.city}&travelType=${formData.travelType}`
    );
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Navbar (omitted here for brevity) */}

      <main className="d-flex flex-grow-1 align-items-center justify-content-center">
        <div
          className="card p-5 shadow-lg"
          style={{
            maxWidth: "500px",
            width: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.95)",
          }}
        >
          <h2 className="text-center mb-4">Plan a New Trip</h2>

          <form onSubmit={handleSubmit}>
            {/* City Selection */}
            <div className="mb-3">
              <label htmlFor="destination" className="form-label">
                Where to?
              </label>
              <select
                id="destination"
                name="city"
                className="form-select"
                value={formData.city}
                onChange={handleChange}
                required
              >
                <option value="">-- Select a place --</option>
                <option value="Pune">Pune</option>
                <option value="Jaipur">Jaipur</option>
                <option value="Udaipur">Udaipur</option>
                <option value="Manali">Manali</option>
                <option value="Shimla">Shimla</option>
                <option value="Kullu">Kullu</option>
                <option value="Satara">Satara</option>
                <option value="Nashik">Nashik</option>
                <option value="Nagpur">Nagpur</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Travel Type */}
            <div className="mb-3">
              <label htmlFor="travelType" className="form-label">
                Travel Type:
              </label>
              <select
                id="travelType"
                name="travelType"
                className="form-select"
                value={formData.travelType}
                onChange={handleChange}
                required
              >
                <option value="">-- Select travel type --</option>
                <option value="solo">Solo</option>
                <option value="couple">Couple</option>
                <option value="group">Group</option>
                <option value="family">Family</option>
              </select>
            </div>

            <button type="submit" className="btn btn-danger w-100">
              Start Planning
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default PlanTrip;
