import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const AdminEdit = () => {
  const { id } = useParams(); // get place id from URL
  const navigate = useNavigate();
  const API_URL = "http://localhost:3000/data";

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    location: "",
    bestTime: "",
    rating: "",
    category: "",
  });

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}`);
        setFormData(res.data);
      } catch (err) {
        toast.error("⚠️ Error fetching place details");
      }
    };
    fetchPlace();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/${id}`, formData);
      toast.success("Place updated successfully!");
      setTimeout(() => navigate("/adminDashboard"), 500);
    } catch (err) {
      toast.error("Error updating place");
    }
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">✏️ Edit Place</h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow-lg">
        <div className="mb-3">
          <label className="form-label">Name:</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description:</label>
          <textarea
            name="description"
            className="form-control"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL:</label>
          <input
            type="text"
            name="image"
            className="form-control"
            value={formData.image}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Location:</label>
          <input
            type="text"
            name="location"
            className="form-control"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Best Time:</label>
          <input
            type="text"
            name="bestTime"
            className="form-control"
            value={formData.bestTime}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rating:</label>
          <input
            type="number"
            name="rating"
            className="form-control"
            step="0.1"
            value={formData.rating}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category:</label>
          <select
            name="category"
            className="form-select"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Hill Station">Hill Station</option>
            <option value="Beach">Beach</option>
            <option value="Historical">Historical</option>
            <option value="Wildlife">Wildlife</option>
            <option value="Adventure">Adventure</option>
          </select>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Update Place
        </button>
      </form>

      <ToastContainer />
    </div>
  );
};

export default AdminEdit;
