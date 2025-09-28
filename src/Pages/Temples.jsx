import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

const Temples = () => {
  const [temples, setTemples] = useState([]);
  const API_URL = "http://localhost:3000/data";

  const fetchTemples = async () => {
    try {
      const res = await axios.get(API_URL);
      // Match any category that contains "temple" (case-insensitive)
      const templeData = res.data.filter((place) =>
        place.category?.toLowerCase().includes("temple")
      );
      setTemples(templeData);
    } catch (err) {
      console.error("Error fetching temples:", err);
    }
  };

  useEffect(() => {
    fetchTemples();
  }, []);

  return (
    <>
          <div className="container my-5">
      <h2 className="text-center mb-4">🛕 Famous Temples</h2>
      <div className="row">
        {temples.length > 0 ? (
          temples.map((temple) => (
            <div key={temple.id} className="col-md-4 mb-4">
              <Link
                to={`/placeDetails/${temple.id}`}
                className="text-decoration-none text-dark"
              >
                <div className="card shadow-lg h-100">
                  {temple.image && (
                    <img
                      src={temple.image}
                      alt={temple.name}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{temple.name}</h5>
                    <p className="mb-1"><strong>Location:</strong> {temple.location}</p>
                    <p className="mb-1"><strong>Best Time:</strong> {temple.bestTime}</p>
                    <p className="mb-1"><strong>Rating:</strong> {temple.rating}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center">No temples found in database.</p>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Temples;
