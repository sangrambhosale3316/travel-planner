import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Destination = () => {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/destinations/${id}`
        );
        setDestination(response.data);
      } catch (err) {
        console.error("Error fetching destination:", err);
        setError("Data not found");
      }
    };

    fetchDestination();
  }, [id]);

  if (error) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5">
          <div className="alert alert-danger text-center">{error}</div>
        </div>
        <Footer />
      </>
    );
  }

  if (!destination) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5 text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Loading...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <header
        className="d-flex align-items-end text-white p-3"
        style={{
          height: "60vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage: `url('${destination.backImage}')`,
          marginTop: "75px",
        }}
      >
        <div
          className="bg-dark bg-opacity-75 p-3 rounded"
          style={{ maxWidth: "500px" }} // keep it compact like first image
        >
          <h1 className="h2 fw-bold">
            {destination.location},{" "}
            <span className="badge bg-warning text-dark ms-2">25°C</span>
            <br />
            {destination.city}
          </h1>
          <p className="mt-3">{destination.description}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container my-5">
        {/* Tabs */}
        <ul className="nav nav-tabs mb-4" id="destinationTab" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              className="nav-link active"
              id="overview-tab"
              data-bs-toggle="tab"
              data-bs-target="#overview-tab-pane"
              type="button"
              role="tab"
            >
              Overview
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="weather-tab"
              data-bs-toggle="tab"
              data-bs-target="#weather-tab-pane"
              type="button"
              role="tab"
            >
              Weather
            </button>
          </li>
        </ul>

        {/* Tab Content */}
        <div className="tab-content" id="destinationTabContent">
          {/* Overview Tab */}
          <div
            className="tab-pane fade show active"
            id="overview-tab-pane"
            role="tabpanel"
          >
            <div className="row g-4">
              <div className="col-12">
                <div className="card shadow-sm p-4">
                  <h4 className="mb-3">Overview</h4>
                  <p>{destination.description}</p>
                  <img
                    className="img-fluid rounded mt-3"
                    src={destination.overviewImage}
                    alt="Overview"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <div className="card shadow-sm p-4 h-100">
                  <h4>Popular Spots</h4>
                  <ul>
                    {destination.popularSpots.split(",").map((spot, idx) => (
                      <li key={idx}>{spot.trim()}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card shadow-sm p-4 h-100">
                  <h4>Usual Trip Duration</h4>
                  <p>
                    A 2-3 day trip allows you to explore iconic landmarks, enjoy
                    local food, and immerse in culture.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Weather Tab */}
          <div className="tab-pane fade" id="weather-tab-pane" role="tabpanel">
            <div className="card shadow-sm p-4">
              <h3>Weather Information</h3>
              <p>Weather details would load here.</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Destination;
