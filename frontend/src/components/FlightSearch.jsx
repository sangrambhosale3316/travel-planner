import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function FlightSearch() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    const selectedCity = localStorage.getItem("selectedCity");

    if (!user || !selectedCity) {
      navigate("/login");
    } else {
      // Set the fixed 'to' value from selectedCity
      setFormData((prev) => ({ ...prev, to: selectedCity }));
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (["adults", "children", "infants"].includes(name)) {
      const intValue = parseInt(value);
      if (isNaN(intValue) || intValue < 0) return;
      setFormData({ ...formData, [name]: intValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { adults, children, infants } = formData;
    const totalPassengers = adults + children + infants;

    if (adults < 1) {
      alert("At least 1 adult is required.");
      return;
    }

    if (totalPassengers > 300) {
      alert("Total passengers cannot exceed 300 for a single booking.");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);

    const departure = new Date(formData.date);

    if (departure < today) {
      alert("Departure date cannot be in the past.");
      return;
    }

    if (departure > maxDate) {
      alert("Departure date cannot be more than 3 months from today.");
      return;
    }

    navigate(
      `/flight-results?from=${formData.from}&to=${formData.to}&date=${formData.date}&adults=${adults}&children=${children}&infants=${infants}`
    );
  };

  return (
    <main
      className="container d-flex justify-content-center align-items-center pt-5 mt-5"
      style={{ minHeight: "calc(100vh - 150px)" }}
    >
      <div
        className="card shadow-lg p-4 w-100"
        style={{
          maxWidth: "650px",
          borderRadius: "20px",
          backgroundColor: "#fff",
        }}
      >
        <h1 className="text-center mb-4 fw-bold" style={{ color: "#2c3e50" }}>
          <i className="fas fa-plane-departure me-2 text-primary"></i>
          Find Your Dream Flight
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="from" className="form-label">
                From
              </label>
              <input
                type="text"
                className="form-control"
                id="from"
                name="from"
                placeholder="Mumbai"
                value={formData.from}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 position-relative">
              <label htmlFor="to" className="form-label">
                To
              </label>
              <input
                type="text"
                className="form-control"
                id="to"
                name="to"
                value={formData.to}
                readOnly
                onFocus={() => setShowTooltip(true)}
                onBlur={() => setShowTooltip(false)}
              />
              {showTooltip && (
                <div
                  className="position-absolute bg-dark text-white p-2 rounded"
                  style={{
                    top: "100%",
                    left: "0",
                    zIndex: "10",
                    fontSize: "0.875rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  To can only be changed via the Plan Trip page.
                </div>
              )}
            </div>

            <div className="col-md-12">
              <label htmlFor="date" className="form-label">
                Departure Date
              </label>
              <input
                type="date"
                className="form-control"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">Passengers</label>
              <div className="row g-2">
                <div className="col-4">
                  <input
                    type="number"
                    className="form-control"
                    name="adults"
                    placeholder="Adults (12+)"
                    value={formData.adults}
                    onChange={handleChange}
                    min="1"
                  />
                </div>
                <div className="col-4">
                  <input
                    type="number"
                    className="form-control"
                    name="children"
                    placeholder="Children (2-12)"
                    value={formData.children}
                    onChange={handleChange}
                    min="0"
                  />
                </div>
                <div className="col-4">
                  <input
                    type="number"
                    className="form-control"
                    name="infants"
                    placeholder="Infants (0-2)"
                    value={formData.infants}
                    onChange={handleChange}
                    min="0"
                  />
                </div>
              </div>
            </div>

            <div className="col-12 d-grid mt-4">
              <button
                type="submit"
                className="btn btn-lg"
                style={{
                  background: "linear-gradient(90deg, #4e54c8, #8f94fb)",
                  border: "none",
                  padding: "14px",
                  fontWeight: "600",
                  borderRadius: "12px",
                  color: "white",
                }}
              >
                <i className="fas fa-search me-2"></i> Search Flights
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
