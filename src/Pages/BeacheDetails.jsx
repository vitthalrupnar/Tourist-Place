import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { IoArrowBackCircle } from "react-icons/io5";
import Footer from "../Components/Footer";

const BeacheDetails = () => {
  const { id } = useParams();
  const [beach, setBeach] = useState(null);
  const navigate = useNavigate();
  const API_URL = "http://localhost:3000/data";

  useEffect(() => {
    const fetchBeach = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}`);
        setBeach(res.data);
      } catch (err) {
        console.error("Error fetching beach details:", err);
      }
    };
    fetchBeach();
  }, [id]);

  if (!beach) {
    return <p className="text-center my-5">Loading beach details...</p>;
  }

  return (
    <>
      <div className="container my-5">
      <button className="btn btn-success mb-3 px-4" onClick={() => navigate(-1)}>
       Back
      </button>
      <div className="card shadow-lg">
        {beach.image && (
          <img
            src={beach.image}
            alt={beach.name}
            className="card-img-top"
            style={{ height: "400px", objectFit: "cover" }}
          />
        )}
        <div className="card-body p-5 lh-lg">
          <h2 className="card-title">{beach.name}</h2>
          <p className="card-text">{beach.description}</p>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>📍 Location:</strong> {beach.location}
            </li>
            <li className="list-group-item">
              <strong>⏰ Best Time:</strong> {beach.bestTime}
            </li>
            <li className="list-group-item">
              <strong>⭐ Rating:</strong> {beach.rating}
            </li>
            <li className="list-group-item">
              <strong>📂 Category:</strong> {beach.category}
            </li>
          </ul>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default BeacheDetails;
