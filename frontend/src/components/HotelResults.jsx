import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function HotelResults() {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("");
  const destination = searchParams.get("destination") || "Jaipur";
  const checkIn = searchParams.get("checkIn") || "2025-09-15"; // default example
  const checkOut = searchParams.get("checkOut") || "2025-09-16"; // default example
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/hotels/") // Returns { allHotels: [...] }
      .then((response) => {
        const allHotels = response.data.allHotels;
        const filteredHotels = allHotels.filter(
          (hotel) => hotel.city.toLowerCase() === destination.toLowerCase()
        );
        setHotels(filteredHotels);

        if (filteredHotels.length > 0) {
          setCity(filteredHotels[0].city);
        } else {
          setCity(destination);
        }
      })
      .catch((error) => {
        console.error("Error fetching hotels:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [destination]);

  const handleViewDeal = (hotel) => {
    const query = new URLSearchParams({
      hotelId: hotel.id,
      city: city,
      checkIn: checkIn,
      checkOut: checkOut,
    }).toString();

    navigate(`/hotel-confirm?${query}`);
  };

  return (
    <div>
      <Navbar />
      <main className="container mb-5" style={{ marginTop: "80px" }}>
        <section className="pt-2">
          <h2 className="fw-bold fs-2 mb-2 text-center">
            {loading
              ? "Loading Hotels..."
              : `${hotels.length} Hotels found in ${city}`}
          </h2>

          <div className="row g-4">
            {hotels.map((hotel) => (
              <div className="col-md-6 col-lg-4 col-xl-3" key={hotel.id}>
                <div className="card hotel-card h-100 shadow-sm border rounded-4 position-relative">
                  <img
                    src={hotel.imageUrl}
                    className="card-img-top"
                    alt={hotel.hotelName}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="star-rating position-absolute top-0 start-0 bg-warning text-white px-2 py-1 rounded-end">
                    <i className="fas fa-star me-1"></i> {hotel.ratings}
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{hotel.hotelName}</h5>
                    <p className="card-text text-muted">
                      <i className="fas fa-map-marker-alt me-1"></i> {city}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <div>
                        <span className="fw-bold fs-5 text-primary">
                          ₹{hotel.rent}
                        </span>
                        <span className="text-muted small"> / Day</span>
                      </div>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleViewDeal(hotel)}
                      >
                        View Deal
                      </button>
                    </div>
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
