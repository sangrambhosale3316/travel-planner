import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";

const FlightResults = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [infants, setInfants] = useState("0");
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fromCity = searchParams.get("from") || "";
    const toCity = searchParams.get("to") || "";
    const travelDate = searchParams.get("date") || "";
    const adultsCount = searchParams.get("adults") || "1";
    const childrenCount = searchParams.get("children") || "0";
    const infantsCount = searchParams.get("infants") || "0";

    setFrom(fromCity);
    setTo(toCity);
    setDate(travelDate);
    setAdults(adultsCount);
    setChildren(childrenCount);
    setInfants(infantsCount);

    fetchFlights(fromCity, toCity, travelDate);
  }, [searchParams]);

  const fetchFlights = async (fromCity, toCity, travelDate) => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8080/flights/");
      const data = response.data;

      const filtered = data.allFlights
        .filter(
          (f) =>
            f.fromCity.trim().toLowerCase() === fromCity.trim().toLowerCase() &&
            f.toCity.trim().toLowerCase() === toCity.trim().toLowerCase()
        )
        .map((f) => {
          if (!travelDate) return f;

          const baseDeparture = new Date(f.departureTime);
          const baseArrival = new Date(f.arrivalTime);
          const travelBase = new Date(travelDate);

          const dep = new Date(travelBase);
          dep.setHours(baseDeparture.getHours(), baseDeparture.getMinutes());

          const arr = new Date(travelBase);
          arr.setHours(baseArrival.getHours(), baseArrival.getMinutes());

          if (
            baseArrival.getDate() !== baseDeparture.getDate() ||
            baseArrival < baseDeparture
          ) {
            arr.setDate(arr.getDate() + 1);
          }

          return {
            ...f,
            departureTime: dep.toISOString(),
            arrivalTime: arr.toISOString(),
          };
        });

      setFlights(filtered);
    } catch (err) {
      setError(err.message || "Failed to fetch flights");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <main className="container my-5 pt-5 text-center">
        <h4>🔄 Loading flights...</h4>
      </main>
    );

  if (error)
    return (
      <main className="container my-5 pt-5 text-center">
        <div className="alert alert-danger">❌ {error}</div>
      </main>
    );

  const capitalizeFirstLetter = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <main className="container my-5 pt-5">
      <h2 className="fw-bold fs-2 mb-4 text-center">
        {flights.length} Flights found from {capitalizeFirstLetter(from)} to {capitalizeFirstLetter(to)} on {date}
      </h2>

      {flights.length === 0 ? (
        <div className="alert alert-warning text-center">
          ⚠️ No flights found for this route.
        </div>
      ) : (
        <div className="vstack gap-3">
          {flights.map((flight) => (
            <div className="card flight-card shadow-sm" key={flight.id}>
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-2">
                    <span className="fw-bold">{flight.flightName}</span>
                  </div>
                  <div className="col-md-3 text-center">
                    <div className="fw-bold">
                      {new Date(flight.departureTime).toLocaleString([], {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                    <small className="text-muted">{flight.fromCity}</small>
                  </div>
                  <div className="col-md-2 text-center">
                    <div className="d-flex align-items-center justify-content-center mb-1">
                      <div className="flex-grow-1 border-top"></div>
                      <span className="mx-2">✈️</span>
                      <div className="flex-grow-1 border-top"></div>
                    </div>
                  </div>
                  <div className="col-md-3 text-center">
                    <div className="fw-bold">
                      {new Date(flight.arrivalTime).toLocaleString([], {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                    <small className="text-muted">{flight.toCity}</small>
                  </div>
                  <div className="col-md-2 text-end">
                    <Link
                      to={`/confirm-booking?flightId=${
                        flight.id
                      }&departureTime=${encodeURIComponent(
                        flight.departureTime
                      )}&arrivalTime=${encodeURIComponent(
                        flight.arrivalTime
                      )}&adults=${adults}&children=${children}&infants=${infants}`}
                      className="btn btn-primary mt-1"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default FlightResults;
