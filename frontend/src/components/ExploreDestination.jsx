import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";

const ExploreDestination = () => {
  const [destinations, setDestinations] = useState([]);
  const [error, setError] = useState(null);

  const query = new URLSearchParams(useLocation().search);
  const selectedCity = query.get("city");

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await axios.get("http://localhost:8080/destinations/");
        const result = response.data;

        // Ensure data exists and filter safely
        const filtered =
          result?.allDestinations?.filter((dest) => {
            if (!dest?.city || !selectedCity) return false;
            return dest.city.toLowerCase() === selectedCity.toLowerCase();
          }) || [];

        setDestinations(filtered);
      } catch (err) {
        console.error(err);
        setError("Failed to load destinations.");
      }
    };

    fetchDestinations();
  }, [selectedCity]);

  return (
    <main className="container mt-5 pt-4">
      {error ? (
        <h3 className="text-danger text-center my-5">{error}</h3>
      ) : destinations.length === 0 ? (
        <h3 className="text-warning text-center my-5">
          {selectedCity
            ? `No destinations found for "${selectedCity}".`
            : "Please select a city to explore destinations."}
        </h3>
      ) : (
        <div className="row">
          {destinations.map((dest) => (
            <div key={dest.id} className="col-sm-12 col-md-6 col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={dest.backImage}
                  className="card-img-top"
                  alt={`${dest.location} view`}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h4 className="card-title fw-bold d-flex justify-content-between align-items-start">
                    {dest.location}, {dest.city}
                    <span className="badge bg-warning text-dark">25°C</span>
                  </h4>
                  <p className="card-text">{dest.description}</p>
                  <Link
                    to={`/destination/${dest.id}`}
                    className="btn btn-primary"
                  >
                    Explore More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default ExploreDestination;
