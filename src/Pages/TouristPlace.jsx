import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../Components/Footer";

const TouristPlace = () => {
  const [places, setPlaces] = useState([]);
  const API_URL = "http://localhost:3000/data";

  const fetchPlaces = async () => {
    try {
      const res = await axios.get(API_URL);
      setPlaces(res.data);
    } catch (err) {
      console.error("Error fetching tourist places:", err);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  return (
    <>
          <div className="container my-5">
      <h2 className="text-center mb-4">All Tourist Places</h2>
      <div className="row">
        {places.length > 0 ? (
          places.map((place) => (
            <div key={place.id} className="col-md-4 mb-4">
              <Link
                to={`/placeDetails/${place.id}`}
                className="text-decoration-none text-dark"
              >
                <div className="card shadow-lg h-100">
                  {place.image && (
                    <img
                      src={place.image}
                      alt={place.name}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{place.name}</h5>
                    <p className="mb-1">
                      <strong>Location:</strong> {place.location}
                    </p>
                    <p className="mb-1">
                      <strong>Best Time:</strong> {place.bestTime}
                    </p>
                    <p className="mb-1">
                      <strong>Rating:</strong> {place.rating}
                    </p>
                    <p className="mb-1">
                      <strong>Category:</strong> {place.category}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center">No tourist places found.</p>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
};

export default TouristPlace;
