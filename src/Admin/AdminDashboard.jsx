import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [places, setPlaces] = useState([]);
  const [expanded, setExpanded] = useState({});
  const API_URL = "http://localhost:3000/data";
  const navigate = useNavigate();

  const fetchPlaces = async () => {
    try {
      const res = await axios.get(API_URL);
      setPlaces(res.data);
    } catch (err) {
      toast.error("Error fetching data");
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        toast.success("Deleted successfully!");
        fetchPlaces();
      } catch (err) {
        console.error("Delete error:", err);
        toast.error("Error deleting place");
      }
    }
  };

  const toggleDescription = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">🌍 Admin Dashboard</h2>

      <div className="d-flex justify-content-end mb-3">
        <button className="btn btn-primary" onClick={() => navigate("/add-new")}>Add New Place</button>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Image</th>
            <th>Location</th>
            <th>Best Time</th>
            <th>Rating</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {places.map((place, index) => {
            const isExpanded = expanded[place.id];
            const shortDesc = place.description && place.description.length > 100 ? place.description.substring(0, 100) + "..." : place.description;

            return (
              <tr key={place.id || index}>
                <td>{place.name}</td>
                <td style={{ maxWidth: "250px" }}>
                  {isExpanded ? place.description : shortDesc}
                  {place.description && place.description.length > 100 && (
                    <button className="btn btn-link p-0 ms-2" style={{ fontSize: "0.9rem" }} onClick={() => toggleDescription(place.id)}>
                      {isExpanded ? "Read Less" : "Read More"}
                    </button>
                  )}
                </td>
                <td>
                  {place.image ? (
                    <img src={place.image} alt={place.name} width="80" />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>{place.location}</td>
                <td>{place.bestTime}</td>
                <td>{place.rating}</td>
                <td>{place.category}</td>
                <td>
                  <button className="btn btn-info btn-sm me-2" onClick={() => navigate(`/read/${place.id}`)}>
                    Read
                  </button>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => navigate(`/edit/${place.id}`)}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(place.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ToastContainer />
    </div>
  );
};

export default AdminDashboard;
