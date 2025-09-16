import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function HotelSearch() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    destination: "",
    checkin: "",
    checkout: "",
  });
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    const selectedCity = localStorage.getItem("selectedCity");

    if (!user || !selectedCity) {
      navigate("/login");
    } else {
      setFormData((prev) => ({ ...prev, destination: selectedCity }));
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const checkinDate = new Date(formData.checkin);
    const checkoutDate = new Date(formData.checkout);

    const maxCheckoutDate = new Date();
    maxCheckoutDate.setDate(today.getDate() + 10);

    if (checkinDate < today) {
      alert("Check-in date cannot be in the past.");
      return;
    }

    if (checkoutDate > maxCheckoutDate) {
      alert("Check-out date cannot be more than 10 days from today.");
      return;
    }

    const queryParams = new URLSearchParams({
      destination: formData.destination,
      checkin: formData.checkin,
      checkout: formData.checkout,
    }).toString();

    navigate(`/hotel-results?${queryParams}`);
  };

  return (
    <div>
      <main className="container py-2" style={{ marginTop: "80px" }}>
        <h2 className="text-center fw-bold fs-2">Search Hotels Here</h2>
        <section className="mb-5 pt-4">
          <div className="card card-body p-4 p-md-5 rounded-4 booking-card border shadow-sm">
            <form id="booking-form" onSubmit={handleSubmit}>
              <div className="row g-3 align-items-end justify-content-around">
                <div className="col-lg-3 col-md-6 position-relative">
                  <label
                    htmlFor="destination"
                    className="form-label small fw-bold"
                  >
                    Destination
                  </label>
                  <input
                    type="text"
                    id="destination"
                    name="destination"
                    placeholder="e.g., Goa"
                    className="form-control form-control-sm"
                    value={formData.destination}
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
                      Destination can only be changed via the Plan Trip page.
                    </div>
                  )}
                </div>

                <div className="col-lg-2 col-md-6">
                  <label htmlFor="checkin" className="form-label small fw-bold">
                    Check-in
                  </label>
                  <input
                    type="date"
                    id="checkin"
                    name="checkin"
                    className="form-control form-control-sm"
                    value={formData.checkin}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-lg-2 col-md-6">
                  <label htmlFor="checkout" className="form-label small fw-bold">
                    Check-out
                  </label>
                  <input
                    type="date"
                    id="checkout"
                    name="checkout"
                    className="form-control form-control-sm"
                    value={formData.checkout}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-lg-2 col-md-12">
                  <button
                    type="submit"
                    className="btn btn-primary w-100 btn-md fw-bold"
                  >
                    Search
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* Offers Section */}
        <section>
          <h2 className="text-center fw-bold fs-2 mb-4">Offers For You</h2>
          <div className="row g-4">
            {[
              {
                src: "https://plus.unsplash.com/premium_photo-1728735030984-fef628ee1929?q=80&w=995&auto=format&fit=crop",
                alt: "Customer Rewards",
                title: "Customer Reward",
                text: "Earn 5% cashback on credit cards",
              },
              {
                src: "https://plus.unsplash.com/premium_photo-1728970536976-a735149b3ca3?q=80&w=1032&auto=format&fit=crop",
                alt: "Earn Points",
                title: "Earn Points",
                text: "Collect points on every booking.",
              },
              {
                src: "https://plus.unsplash.com/premium_photo-1728897797961-9781e07c6e34?q=80&w=870&auto=format&fit=crop",
                alt: "All-Inclusive Resorts",
                title: "All-Inclusive Resorts",
                text: "Book 5 nights, get 1 free!",
              },
              {
                src: "https://plus.unsplash.com/premium_photo-1728970536941-955336bd7ef9?q=80&w=1032&auto=format&fit=crop",
                alt: "Last Minute Deals",
                title: "Last Minute Deals",
                text: "Save up to 40% on select stays.",
              },
            ].map((offer, index) => (
              <div className="col-sm-6 col-lg-3" key={index}>
                <div className="card h-100 border-0 rounded-4 overflow-hidden shadow-sm">
                  <img
                    src={offer.src}
                    className="card-img-top"
                    alt={offer.alt}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-semibold">{offer.title}</h5>
                    <p className="card-text">{offer.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
