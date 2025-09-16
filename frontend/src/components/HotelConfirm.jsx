import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaPhone,
  FaEnvelope,
  FaStar,
  FaWifi,
  FaParking,
  FaSwimmer,
  FaSnowflake,
  FaUtensils,
} from "react-icons/fa";

export default function HotelConfirm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const hotelId = searchParams.get("hotelId");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const city = searchParams.get("city");

  const [hotel, setHotel] = useState(null);
  const [adults, setAdults] = useState(1); // start with 1 adult by default
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1); // will be auto-calculated

  const taxRate = 0.18; // 18%

  useEffect(() => {
    axios
      .get("http://localhost:8080/hotels/")
      .then((response) => {
        const allHotels = response.data.allHotels;
        const selectedHotel = allHotels.find((h) => h.id === Number(hotelId));
        setHotel(selectedHotel || null);
      })
      .catch((error) => console.error("Error fetching hotel data:", error));
  }, [hotelId]);

  // Auto-calculate rooms whenever adults or children change
  useEffect(() => {
    const totalPeople = adults + children;
    const minRoomsRequired = Math.ceil(totalPeople / 3); // max 3 people per room
    setRooms(minRoomsRequired);
  }, [adults, children]);

  if (!hotel) {
    return <div className="text-center py-5">Loading hotel details...</div>;
  }

  const totalPeople = adults + children;
  const subTotal = rooms * hotel.rent;
  const taxes = subTotal * taxRate;
  const totalPrice = subTotal + taxes;

  const handleBooking = () => {
    if (adults < 1) {
      alert("At least 1 adult is required to proceed with booking.");
      return;
    }

    // Redirect to PaymentPage with all necessary hotel details
    const queryParams = new URLSearchParams({
      hotelId: hotel.id,
      hotelName: hotel.hotelName,
      hotelPhone: hotel.phone,
      hotelEmail: hotel.email,
      city,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adultsCount: adults.toString(),
      childrenCount: children.toString(),
      totalPeople: totalPeople.toString(),
      totalAmount: totalPrice.toString(),
    });

    navigate(`/payment?${queryParams.toString()}`);
  };

  return (
    <div className="container py-5 mt-5">
      <h2 className="text-center mb-4 fw-bold">Confirm Your Booking</h2>
      <div className="row g-4">
        {/* Left Column */}
        <div className="col-lg-7">
          {/* Hotel Details */}
          <div className="card mb-4">
            <h5 className="card-header fw-bold">Hotel Details</h5>
            <div className="card-body">
              <p className="fw-bold text-primary fs-5">{hotel.hotelName}</p>
              <p className="text-muted mb-1">
                <FaPhone className="me-2" /> {hotel.phone}
              </p>
              <p className="text-muted mb-1">
                <FaEnvelope className="me-2" /> {hotel.email}
              </p>
              <p className="text-muted mb-1">
                <FaStar className="me-2 text-warning" /> Star Rating: {hotel.ratings}
              </p>
              <p className="text-muted">
                Max People for one room: <span className="fw-bold">3</span>
              </p>
              <div className="d-flex flex-wrap gap-3 mt-2">
                <span>
                  <FaWifi /> Wi-Fi
                </span>
                <span>
                  <FaParking /> Parking
                </span>
                <span>
                  <FaSwimmer /> Pool
                </span>
                <span>
                  <FaSnowflake /> AC
                </span>
                <span>
                  <FaUtensils /> Breakfast
                </span>
              </div>
            </div>
          </div>

          {/* Room Details */}
          <div className="card mb-4">
            <h5 className="card-header fw-bold">Room Details</h5>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Adults count</label>
                  <input
                    type="number"
                    className="form-control"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    min="1"
                    placeholder="Adults (18+)"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Children count</label>
                  <input
                    type="number"
                    className="form-control"
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    min="0"
                    placeholder="Children (2-18)"
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Rooms count</label>
                  <input type="number" className="form-control" value={rooms} readOnly />
                  <small className="text-muted">Auto-calculated (max 3 people/room)</small>
                </div>
              </div>
              <p className="mt-3 fw-bold">Total People: {totalPeople}</p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-lg-5">
          <div className="card sticky-top">
            <h5 className="card-header fw-bold">Price Details</h5>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span>
                  ₹{hotel.rent} x {rooms} room(s)
                </span>
                <span>₹{subTotal}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Taxes (18%)</span>
                <span>₹{taxes}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
                <span>Total</span>
                <span>₹{totalPrice}</span>
              </div>
              <button className="btn btn-primary w-100" onClick={handleBooking}>
                Proceed to Payment
              </button>
              <p className="text-muted small mt-2 text-center">
                By proceeding, you agree to our terms and conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
