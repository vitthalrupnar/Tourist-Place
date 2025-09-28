import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Footer from "../Components/Footer";

const PlaceDetails = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const navigate = useNavigate();
  const API_URL = "http://localhost:3000/data";

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}`);
        setPlace(res.data);
      } catch (err) {
        console.error("Error fetching place details:", err);
      }
    };
    fetchPlace();
  }, [id]);

  if (!place) {
    return <p className="text-center my-5">Loading details...</p>;
  }

  return (
    <>
          <div className="container my-5">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>
      <div className="card shadow-lg">
        {place.image && (
          <img
            src={place.image}
            alt={place.name}
            className="card-img-top"
            style={{ height: "400px", objectFit: "cover" }}
          />
        )}
        <div className="card-body">
          <h2 className="card-title">{place.name}</h2>
          <p className="card-text">{place.description}</p>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Location:</strong> {place.location}
            </li>
            <li className="list-group-item">
              <strong>Best Time:</strong> {place.bestTime}
            </li>
            <li className="list-group-item">
              <strong>Rating:</strong> {place.rating}
            </li>
            <li className="list-group-item">
              <strong>Category:</strong> {place.category}
            </li>
          </ul>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default PlaceDetails;
