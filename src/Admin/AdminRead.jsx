import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminRead = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const API_URL = "http://localhost:3000/data";

  const [place, setPlace] = useState(null);

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}`);
        setPlace(res.data);
      } catch (err) {
        toast.error("⚠️ Error fetching place details");
      }
    };
    fetchPlace();
  }, [id]);

  if (!place) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <p>Loading details...</p>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <div className="card shadow-lg p-4">
        <h2 className="text-center mb-4">{place.name}</h2>

        {place.image && (
          <img src={place.image} alt={place.name} className="img-fluid rounded mb-3" style={{ maxHeight: "400px", objectFit: "cover" }}/>
        )}

        <p><strong>Description: </strong> {place.description}</p>
        <p><strong>Location: </strong> {place.location}</p>
        <p><strong>Best Time to Visit: </strong> {place.bestTime}</p>
        <p><strong>Rating: </strong> ⭐ {place.rating}</p>
        <p><strong>Category: </strong> {place.category}</p>

        <div className="d-flex justify-content-between mt-4">
          <Link to='/adminDashboard' className="btn btn-secondary">
            Back
          </Link>
          <Link to={`/edit/${place.id}`} className="btn btn-warning">
            Edit
          </Link>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AdminRead;
