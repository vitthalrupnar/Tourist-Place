import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

const HillStations = () => {
  const [hillStations, setHillStations] = useState([]);
  const API_URL = "http://localhost:3000/data";

  const fetchHillStations = async () => {
    try {
      const res = await axios.get(API_URL);
      // filter category = Hill Station (make case-insensitive)
      const hillData = res.data.filter(
        (place) => place.category.toLowerCase() === "hill station" || place.category.toLowerCase() === "hillstation"
      );
      setHillStations(hillData);
    } catch (err) {
      console.error("Error fetching hill stations:", err);
    }
  };

  useEffect(() => {
    fetchHillStations();
  }, []);

  return (
    <>
          <div className="container my-5">
      <h2 className="text-center mb-4">Hill Stations</h2>
      <div className="row">
        {hillStations.length > 0 ? (
          hillStations.map((hill) => (
            <div key={hill.id} className="col-md-4 mb-4">
              <Link
                to={`/placeDetails/${hill.id}`}
                className="text-decoration-none text-dark"
              >
                <div className="card shadow-lg h-100">
                  {hill.image && (
                    <img
                      src={hill.image}
                      alt={hill.name}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{hill.name}</h5>
                    <p className="mb-1"><strong>📍 Location:</strong> {hill.location}</p>
                    <p className="mb-1"><strong>⏰ Best Time:</strong> {hill.bestTime}</p>
                    <p className="mb-1"><strong>⭐ Rating:</strong> {hill.rating}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center">No hill stations found.</p>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
};

export default HillStations;
