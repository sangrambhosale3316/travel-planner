import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ConfirmFlightBooking() {
  const [selectedClass, setSelectedClass] = useState("economy");
  const [idType, setIdType] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [idPlaceholder, setIdPlaceholder] = useState("Enter ID Number");
  const [flight, setFlight] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const id = searchParams.get("flightId");
  const departureTimeParam = searchParams.get("departureTime");
  const arrivalTimeParam = searchParams.get("arrivalTime");

  const FACILITIES = {
    economy: "Snacks, Standard Seating",
    premium: "Snacks, Extra Legroom, Priority Boarding",
    business: "Full Meal, Lounge Access, Extra Baggage",
  };

  useEffect(() => {
    const fetchFlight = async () => {
      if (!id) return;
      try {
        const response = await axios.get(`http://localhost:8080/flights/${id}`);
        setFlight(response.data);
      } catch (err) {
        console.error("Failed to fetch flight:", err);
      }
    };
    fetchFlight();

    // Get adults, children, infants from URL
    setAdults(parseInt(searchParams.get("adults") || "1"));
    setChildren(parseInt(searchParams.get("children") || "0"));
    setInfants(parseInt(searchParams.get("infants") || "0"));
  }, [id, searchParams]);

  useEffect(() => {
    if (idType === "Passport") {
      setIdPlaceholder("e.g., A1234567");
    } else if (idType === "Aadhaar") {
      setIdPlaceholder("12-digit Aadhaar number");
    } else {
      setIdPlaceholder("Enter ID Number");
    }
  }, [idType]);

  if (!flight)
    return <p className="text-center mt-5">Loading flight details...</p>;

  const departureTime = new Date(departureTimeParam).toLocaleString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const arrivalTime = new Date(arrivalTimeParam).toLocaleString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const singlePrice =
    selectedClass === "economy"
      ? flight.economyPrice
      : selectedClass === "premium"
      ? flight.premiumEconomyPrice
      : flight.businessPrice;

  const totalAmount = singlePrice * (adults + children + infants);

  const handleProceedToPayment = () => {
    if (!idType || !idNumber.trim()) {
      alert("Please select ID Type and enter the corresponding ID Number.");
      return;
    }

    if (idType === "Aadhaar") {
      if (!/^\d{12}$/.test(idNumber)) {
        alert("Aadhaar number must be exactly 12 digits.");
        return;
      }
    } else if (idType === "Passport") {
      if (!/^[A-Za-z0-9]{6,9}$/.test(idNumber)) {
        alert("Passport number must be alphanumeric (6 to 9 characters).");
        return;
      }
    }

    // Calculate individual ticket prices
    const adultsTicketPrice = singlePrice * adults;
    const childrenTicketPrice = singlePrice * children;
    const infantsTicketPrice = singlePrice * infants;

    navigate(
      `/payment?flightId=${encodeURIComponent(flight.id)}` +
        `&flightName=${encodeURIComponent(flight.flightName)}` +
        `&fromCity=${encodeURIComponent(flight.fromCity)}` +
        `&toCity=${encodeURIComponent(flight.toCity)}` +
        `&departureTime=${encodeURIComponent(departureTime)}` +
        `&arrivalTime=${encodeURIComponent(arrivalTime)}` +
        `&selectedClass=${selectedClass}` +
        `&idType=${encodeURIComponent(idType)}` +
        `&idNumber=${encodeURIComponent(idNumber)}` +
        `&adultscount=${adults}&adultsticketprice=${adultsTicketPrice}` +
        `&childrencount=${children}&childrenticketprice=${childrenTicketPrice}` +
        `&infantscount=${infants}&infantsticketprice=${infantsTicketPrice}` +
        `&totalAmount=${totalAmount}`
    );
  };

  return (
    <>
      <Navbar />

      <main className="container pt-5 mt-5">
        <h2 className="text-center fw-bold">Complete Your Booking</h2>
        <section className="pt-4">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-8">
              <div className="card mb-4">
                <h5 className="card-header fw-bold">Flight Details</h5>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6 mb-2">
                      <strong>Flight:</strong> {flight.flightName}
                    </div>
                    <div className="col-md-6 mb-2">
                      <strong>From:</strong> {flight.fromCity}
                    </div>
                    <div className="col-md-6 mb-2">
                      <strong>To:</strong> {flight.toCity}
                    </div>
                    <div className="col-md-6 mb-2">
                      <strong>Departure:</strong> {departureTime}
                    </div>
                    <div className="col-md-6 mb-2">
                      <strong>Arrival:</strong> {arrivalTime}
                    </div>
                    <div className="col-md-6 mb-2">
                      <strong>Facilities:</strong> {FACILITIES[selectedClass]}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card mb-4">
                <h5 className="card-header fw-bold">Travel Class</h5>
                <div className="card-body">
                  <div className="btn-group w-100">
                    <input
                      type="radio"
                      className="btn-check"
                      name="travelClass"
                      id="economy"
                      value="economy"
                      checked={selectedClass === "economy"}
                      onChange={(e) => setSelectedClass(e.target.value)}
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="economy"
                    >
                      Economy
                    </label>

                    <input
                      type="radio"
                      className="btn-check"
                      name="travelClass"
                      id="premium"
                      value="premium"
                      checked={selectedClass === "premium"}
                      onChange={(e) => setSelectedClass(e.target.value)}
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="premium"
                    >
                      Premium Economy
                    </label>

                    <input
                      type="radio"
                      className="btn-check"
                      name="travelClass"
                      id="business"
                      value="business"
                      checked={selectedClass === "business"}
                      onChange={(e) => setSelectedClass(e.target.value)}
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="business"
                    >
                      Business
                    </label>
                  </div>
                </div>
              </div>

              <div className="card mb-4">
                <h5 className="card-header fw-bold">Passenger Information</h5>
                <div className="card-body">
                  <form id="passenger-form" noValidate>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">ID Type</label>
                        <select
                          className="form-select"
                          value={idType}
                          onChange={(e) => setIdType(e.target.value)}
                        >
                          <option value="">Select ID Type</option>
                          <option value="Passport">Passport</option>
                          <option value="Aadhaar">Aadhaar</option>
                        </select>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">ID Number</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder={idPlaceholder}
                          value={idNumber}
                          onChange={(e) => setIdNumber(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card summary-card sticky-top">
                <h5 className="card-header fw-bold">Booking Summary</h5>
                <div className="card-body">
                  <div className="mb-2">
                    <strong>Adults ({adults}):</strong> ₹
                    {(singlePrice * adults).toLocaleString()}
                  </div>
                  <div className="mb-2">
                    <strong>Children ({children}):</strong> ₹
                    {(singlePrice * children).toLocaleString()}
                  </div>
                  <div className="mb-2">
                    <strong>Infants ({infants}):</strong> ₹
                    {(singlePrice * infants).toLocaleString()}
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between fw-bold fs-5">
                    <span>Total Amount</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      className="btn btn-primary btn-lg"
                      onClick={handleProceedToPayment}
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
