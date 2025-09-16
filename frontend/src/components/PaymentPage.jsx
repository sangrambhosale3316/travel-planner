import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function PaymentPage() {
  const [searchParams] = useSearchParams();

  // Flight query params
  const flightId = searchParams.get("flightId");
  const flightName = searchParams.get("flightName");
  const fromCity = searchParams.get("fromCity");
  const toCity = searchParams.get("toCity");
  const departureTime = searchParams.get("departureTime");
  const arrivalTime = searchParams.get("arrivalTime");
  const selectedClass = searchParams.get("selectedClass");
  const idType = searchParams.get("idType");
  const idNumber = searchParams.get("idNumber");
  const adultsCountFlight = parseInt(searchParams.get("adultscount")) || 0;
  const adultsTicketPrice = parseFloat(searchParams.get("adultsticketprice")) || 0;
  const childrenCountFlight = parseInt(searchParams.get("childrencount")) || 0;
  const childrenTicketPrice = parseFloat(searchParams.get("childrenticketprice")) || 0;
  const infantsCount = parseInt(searchParams.get("infantscount")) || 0;
  const infantsTicketPrice = parseFloat(searchParams.get("infantsticketprice")) || 0;
  const totalAmountFlight = parseFloat(searchParams.get("totalAmount")) || 0;

  // Hotel query params
  const hotelId = searchParams.get("hotelId");
  const hotelName = searchParams.get("hotelName");
  const hotelPhone = searchParams.get("hotelPhone") || "NA";
  const hotelEmail = searchParams.get("hotelEmail") || "NA";
  const city = searchParams.get("city") || "NA";
  const checkInDate = searchParams.get("checkInDate") || "2025-01-01";
  const checkOutDate = searchParams.get("checkOutDate") || "2025-01-02";
  const adultsCountHotel = parseInt(searchParams.get("adultsCount")) || 0;
  const childrenCountHotel = parseInt(searchParams.get("childrenCount")) || 0;
  const totalPeople = parseInt(searchParams.get("totalPeople")) || 0;
  const totalAmountHotel = parseFloat(searchParams.get("totalAmount")) || 0;

  const isFlightBooking = !!flightId;
  const isHotelBooking = !!hotelId;

  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user ? user.id : null;

  // Payment fields
  const [paymentMethod, setPaymentMethod] = useState("card"); // "card" or "upi"
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardHolderName, setCardHolderName] = useState("");
  const [upiId, setUpiId] = useState("");

  const handlePaymentConfirm = async () => {
    // Validation
    if (paymentMethod === "card") {
      if (!cardNumber || !expiry || !cvv || !cardHolderName) {
        alert("Please fill all card details.");
        return;
      }
      if (!/^\d{16}$/.test(cardNumber)) {
        alert("Card Number must be 16 digits.");
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        alert("Expiry must be in MM/YY format.");
        return;
      }
      if (!/^\d{3}$/.test(cvv)) {
        alert("CVV must be 3 digits.");
        return;
      }
    } else if (paymentMethod === "upi") {
      if (!upiId || !/^[\w.-]+@[\w.-]+$/.test(upiId)) {
        alert("Enter a valid UPI ID (example: yourname@bank).");
        return;
      }
    }

    if (isFlightBooking) {
      // Flight booking payload
      let cardNumberAPI = "NA",
        expiryAPI = "NA",
        cvvAPI = "NA",
        cardholderNameAPI = "NA",
        upiIdAPI = "NA";

      if (paymentMethod === "card") {
        cardNumberAPI = cardNumber;
        expiryAPI = expiry;
        cvvAPI = cvv;
        cardholderNameAPI = cardHolderName;
      } else if (paymentMethod === "upi") {
        upiIdAPI = upiId;
      }

      const payload = {
        flightId: parseInt(flightId),
        flightName,
        fromCity,
        toCity,
        departureTime,
        arrivalTime,
        selectedClass,
        idType,
        idNumber,
        adultsCount: adultsCountFlight,
        adultsTicketPrice,
        childrenCount: childrenCountFlight,
        childrenTicketPrice,
        infantsCount,
        infantsTicketPrice,
        totalAmount: totalAmountFlight,
        userId: parseInt(userId),
        cardNumber: cardNumberAPI,
        expiry: expiryAPI,
        cvv: cvvAPI,
        cardholderName: cardholderNameAPI,
        upiId: upiIdAPI,
      };

      try {
        await axios.post("http://localhost:8080/flight-bookings/", payload);
        alert("Flight booking successful!");
      } catch (error) {
        console.error(error);
        alert("Booking failed. Please try again.");
      }
    } else if (isHotelBooking) {
      // Hotel booking payload
      let cardNumberAPI = "NA",
        expiryAPI = "NA",
        cvvAPI = "NA",
        cardholderNameAPI = "NA",
        upiIdAPI = "NA";

      if (paymentMethod === "card") {
        cardNumberAPI = cardNumber;
        expiryAPI = expiry;
        cvvAPI = cvv;
        cardholderNameAPI = cardHolderName;
      } else if (paymentMethod === "upi") {
        upiIdAPI = upiId;
      }

      const payload = {
        hotelId: parseInt(hotelId),
        hotelName,
        hotelPhone,
        hotelEmail,
        city,
        checkInDate,
        checkOutDate,
        adultsCount: adultsCountHotel,
        childrenCount: childrenCountHotel,
        totalPeople,
        totalAmount: totalAmountHotel,
        userId: parseInt(userId),
        cardholderName: cardholderNameAPI,
        cardNumber: cardNumberAPI,
        expiry: expiryAPI,
        cvv: cvvAPI,
        upiId: upiIdAPI
      };

      try {
        await axios.post("http://localhost:8080/hotel-bookings/", payload);
        alert(`Hotel booking successful for ${hotelName}!`);
      } catch (error) {
        console.error(error);
        alert("Hotel booking failed. Please try again.");
      }
    }
  };

  const capitalizeFirstLetter = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <>
      <Navbar />
      <main className="container pt-5 mt-5">
        <h2 className="text-center fw-bold mb-4">Complete Your Booking</h2>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card p-4">
              <h5 className="fw-bold mb-3">Select Payment Method</h5>

              <ul className="nav nav-pills mb-3">
                <li className="nav-item">
                  <button
                    className={`nav-link ${paymentMethod === "card" ? "active" : ""}`}
                    onClick={() => setPaymentMethod("card")}
                  >
                    Card
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${paymentMethod === "upi" ? "active" : ""}`}
                    onClick={() => setPaymentMethod("upi")}
                  >
                    UPI
                  </button>
                </li>
              </ul>

              <div className="tab-content">
                {paymentMethod === "card" && (
                  <div className="tab-pane fade show active">
                    <div className="mb-3">
                      <label className="form-label">Card Number</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="MM/YY"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">CVV</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="123"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Cardholder Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="John Doe"
                        value={cardHolderName}
                        onChange={(e) => setCardHolderName(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === "upi" && (
                  <div className="tab-pane fade show active">
                    <div className="mb-3">
                      <label className="form-label">Your UPI ID</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="yourname@bank"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                className="btn btn-primary mt-3"
                onClick={handlePaymentConfirm}
              >
                Pay ₹
                {(isFlightBooking
                  ? totalAmountFlight
                  : isHotelBooking
                  ? totalAmountHotel
                  : 0
                ).toLocaleString()}
              </button>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card p-4">
              <h5 className="fw-bold mb-3">Booking Summary</h5>

              {isFlightBooking && (
                <>
                  <p><strong>Flight Name:</strong> {flightName}</p>
                  <p><strong>Class:</strong> {capitalizeFirstLetter(selectedClass)}</p>
                  <hr />
                  <h5><strong>Total Amount:</strong> ₹{totalAmountFlight.toLocaleString()}</h5>
                </>
              )}

              {isHotelBooking && (
                <>
                  <p><strong>Hotel Name:</strong> {hotelName}</p>
                  <p><strong>Total People:</strong> {totalPeople}</p>
                  <hr />
                  <h5><strong>Total Amount:</strong> ₹{totalAmountHotel.toLocaleString()}</h5>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
