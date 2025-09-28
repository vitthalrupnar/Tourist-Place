import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import { IoStarOutline } from "react-icons/io5";
import Footer from "../Components/Footer";

const Beaches = () => {
  const [beaches, setBeaches] = useState([]);
  const API_URL = "http://localhost:3000/data";

  const fetchBeaches = async () => {
    try {
      const res = await axios.get(API_URL);
      const beachData = res.data.filter(
        (place) => place.category.toLowerCase() === "beach"
      );
      setBeaches(beachData);
    } catch (err) {
      console.error("Error fetching beaches:", err);
    }
  };

  useEffect(() => {
    fetchBeaches();
  }, []);

  return (
    <>
      <div className="container px-5 my-5">
      <h2 className="text-center mb-4"><i><b>__Beaches__</b></i></h2>
      <div className="row">
        {beaches.length > 0 ? (
          beaches.map((beach) => (
            <div key={beach.id} className="col-md-4 mb-4">
              <Link to={`/beacheDetails/${beach.id}`} className="text-decoration-none text-dark ">
                <div className="card shadow-lg h-100">
                  {beach.image && (
                    <img
                      src={beach.image}
                      alt={beach.name}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{beach.name}</h5>
                    <p className="mb-1">
                      <strong>Location:</strong> {beach.location}
                    </p>
                    <p className="mb-1">
                      <strong>Best Time:</strong> {beach.bestTime}
                    </p>
                    <p className="mb-1 d-flex align-items-center gap-2">
                      <strong>Rating: </strong>  <span className=" d-flex align-items-center gap-1">{beach.rating}<IoStarOutline /></span>
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center">No beaches found.</p>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Beaches;
