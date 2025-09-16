import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ItineraryPlanner() {
  const [selectedCity, setSelectedCity] = useState("");
  const [destinations, setDestinations] = useState([]);
  const [dayCounter, setDayCounter] = useState(0);
  const [days, setDays] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);

  const [tripStart, setTripStart] = useState("");
  const [tripEnd, setTripEnd] = useState("");

  // Fetch data + trip details
  useEffect(() => {
    const storedCity = localStorage.getItem("selectedCity");
    const storedStart = localStorage.getItem("tripStartDate");
    const storedEnd = localStorage.getItem("tripEndDate");

    if (storedStart && storedEnd) {
      setTripStart(storedStart);
      setTripEnd(storedEnd);
    }

    if (storedCity) {
      setSelectedCity(storedCity);

      fetch("http://localhost:8080/destinations/")
        .then((res) => res.json())
        .then((data) => {
          const cityDestinations = data.allDestinations.filter(
            (d) => d.city?.toLowerCase() === storedCity.toLowerCase()
          );
          setDestinations(cityDestinations);
        })
        .catch((err) => console.error("Error fetching destinations:", err));
    }
  }, []);

  const addDay = () => {
    const newDay = { id: dayCounter + 1, date: "", activities: [] };
    setDays([...days, newDay]);
    setDayCounter(dayCounter + 1);
  };

  const addActivityToDay = (dayId, text) => {
    setDays(
      days.map((day) =>
        day.id === dayId
          ? { ...day, activities: [...day.activities, text] }
          : day
      )
    );
  };

  const clearItinerary = () => {
    if (window.confirm("Are you sure you want to clear the entire itinerary?")) {
      setDays([]);
      setDayCounter(0);
    }
  };

  // Validate and update day date
  const handleDateChange = (dayId, value) => {
    const selectedDate = new Date(value);
    const start = new Date(tripStart);
    const end = new Date(tripEnd);

    // Check if within trip range
    if (selectedDate < start || selectedDate > end) {
      alert(`Date must be between ${tripStart} and ${tripEnd}`);
      return;
    }

    // Check order with previous day
    const currentIndex = days.findIndex((d) => d.id === dayId);
    if (currentIndex > 0) {
      const prevDay = days[currentIndex - 1];
      if (prevDay.date && new Date(prevDay.date) > selectedDate) {
        alert(`Day ${dayId} cannot be earlier than Day ${prevDay.id}`);
        return;
      }
    }

    // Update state
    setDays(
      days.map((d) => (d.id === dayId ? { ...d, date: value } : d))
    );
  };

  return (
    <>
      <Navbar />

      <main className="pt-5 mt-5">
        <section className="container py-5">
          <div className="row g-4">
            {/* Left Activities */}
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="fw-bold mb-3">Activities in {selectedCity}</h5>
                  {destinations.length > 0 ? (
                    destinations.map((place) => (
                      <div
                        key={place.id}
                        className="p-2 mb-2 bg-light border rounded"
                        draggable
                        onDragStart={() => setDraggedItem(place.location)}
                      >
                        <strong>{place.location}</strong>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted">No activities found.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Itinerary */}
            <div className="col-lg-8">
              <div className="card p-3">
                <div className="d-flex justify-content-between mb-3">
                  <h3 className="fw-bold">Your Itinerary</h3>
                  <div>
                    <button className="btn btn-primary me-2" onClick={addDay}>
                      + Add Day
                    </button>
                    <button
                      className="btn btn-success me-2"
                      onClick={() => {
                        console.log("Save clicked");
                      }}
                    >
                      💾 Save
                    </button>
                    <button className="btn btn-danger" onClick={clearItinerary}>
                      🗑️ Clear
                    </button>
                  </div>
                </div>

                {days.length === 0 && (
                  <div className="text-center text-muted p-5 border rounded">
                    <i className="fas fa-route fa-3x mb-3"></i>
                    <p>No Days Added Yet! Start building your dream itinerary.</p>
                    <button className="btn btn-primary" onClick={addDay}>
                      Add Your First Day
                    </button>
                  </div>
                )}

                {days.map((day) => (
                  <div key={day.id} className="card mb-3">
                    <div className="card-header d-flex justify-content-between">
                      <h5 className="mb-0 fw-bold">Day {day.id}</h5>
                      <input
                        type="date"
                        className="form-control w-auto"
                        min={tripStart}
                        max={tripEnd}
                        value={day.date}
                        onChange={(e) => handleDateChange(day.id, e.target.value)}
                      />
                    </div>
                    <div
                      className="card-body border"
                      style={{ minHeight: "100px" }}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (draggedItem) addActivityToDay(day.id, draggedItem);
                      }}
                    >
                      {day.activities.length === 0 ? (
                        <p className="text-muted small text-center">
                          Drag activities here or add a custom one.
                        </p>
                      ) : (
                        day.activities.map((act, idx) => (
                          <div
                            key={idx}
                            className="p-2 mb-2 bg-primary text-white rounded"
                          >
                            {act}
                          </div>
                        ))
                      )}
                    </div>
                    <div className="card-footer">
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Add custom activity..."
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && e.target.value.trim()) {
                              addActivityToDay(day.id, e.target.value.trim());
                              e.target.value = "";
                            }
                          }}
                        />
                        <button
                          className="btn btn-outline-secondary"
                          onClick={(e) => {
                            const input = e.target.previousSibling;
                            if (input.value.trim()) {
                              addActivityToDay(day.id, input.value.trim());
                              input.value = "";
                            }
                          }}
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
