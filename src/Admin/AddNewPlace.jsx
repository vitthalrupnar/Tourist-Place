import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";

const AddNewPlace = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    location: "",
    bestTime: "",
    rating: "",
    category: ""
  });

  const categories = ["Beach", "Tourist", "Hill Station", "Temples", "Other"];

  const API_URL = "http://localhost:3000/data";
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API_URL, {
        ...formData,
        rating: parseFloat(formData.rating) || 0
      });
      toast.success("Place added successfully!");
      navigate("/adminDashboard");
    } catch (err) {
      console.error("Error adding place:", err);
      toast.error("Failed to add place");
    }
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">Add New Place</h2>

      <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required/>
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea name="description" className="form-control" value={formData.description} onChange={handleChange} required/>
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input type="url" name="image" className="form-control" value={formData.image} onChange={handleChange}/>
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input type="text" name="location" className="form-control" value={formData.location} onChange={handleChange}/>
        </div>

        <div className="mb-3">
          <label className="form-label">Best Time</label>
          <input type="text" name="bestTime" className="form-control" value={formData.bestTime} onChange={handleChange}/>
        </div>

        <div className="mb-3">
          <label className="form-label">Rating</label>
          <input type="number" step="0.1" min="0" max="5" name="rating" className="form-control" value={formData.rating} onChange={handleChange}/>
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            name="category"
            className="form-select"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Category --</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="d-flex justify-content-between">
          <Link to='/adminDashboard' className="btn btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn btn-success">
            Save Place
          </button>
        </div>
      </form>

      <ToastContainer />
    </div>
  );
};

export default AddNewPlace;
