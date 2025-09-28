import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "../Styles/Home.module.css";
import { FaLocationDot } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import Footer from "../Components/Footer";
import video from '../assets/Homebgvideo1.mp4'

const Home = () => {
  const [places, setPlaces] = useState([]);
  const API_URL = "http://localhost:3000/data";

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await axios.get(API_URL);
        setPlaces(res.data.slice(0, 6)); // Show only first 6 places
      } catch (err) {
        console.error("Error fetching places:", err);
      }
    };
    fetchPlaces();
  }, []);

  return (
    <>
      <div>
        {/* Hero Section with Video */}
        <div
          className={`${styles.heroSection} position-relative text-center text-white`}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className={styles.videoBackground}
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div
            className={`${styles.heroContent} position-absolute top-50 start-50 translate-middle text-center`}
          >
            <h1 className="display-4 fw-bold">Discover Beautiful Places</h1>
            <p className="lead">
              Explore beaches, hill stations, temples & more across India.
            </p>
            <Link to="/tourist-places" className="btn btn-primary btn-lg mt-3">
              Explore Now
            </Link>
          </div>
        </div>

        {/* Categories Section */}
        <div className="container my-5">
          <h2 className="text-center mb-4 fw-bold">Popular Categories</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <Link to="/beaches" className="text-decoration-none text-dark">
                <div className="card shadow-lg h-100 border-0">
                  <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
                    className="card-img-top"
                    alt="Beaches"
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">Beaches</h5>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-4">
              <Link
                to="/hillstations"
                className="text-decoration-none text-dark"
              >
                <div className="card shadow-lg h-100 border-0">
                  <img
                    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
                    className="card-img-top"
                    alt="Hill Stations"
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">Hill Stations</h5>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-4">
              <Link to="/temples" className="text-decoration-none text-dark">
                <div className="card shadow-lg h-100 border-0">
                  <img
                    src="https://www.holidify.com/images/cmsuploads/compressed/shutterstock_719142601_20200303151010.png"
                    className="card-img-top"
                    alt="Temples"
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">Temples</h5>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Featured Places from API */}
        <div className="container my-5">
          <h2 className="text-center mb-4 fw-bold">Featured Places</h2>
          <div className="row g-4">
            {places.length > 0 ? (
              places.map((place) => (
                <div key={place.id} className="col-md-4">
                  <Link
                    to={`/place/${place.id}`}
                    className="text-decoration-none text-dark"
                  >
                    <div className="card shadow-lg h-100 border-0">
                      <img
                        src={place.image}
                        alt={place.name}
                        className="card-img-top"
                        style={{ height: "220px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5 className="fw-bold">{place.name}</h5>
                        <p className="text-muted mb-1 d-flex align-items-center gap-1">
                          {place.location}
                          <FaLocationDot />
                        </p>
                        <p className="mb-1 d-flex align-items-center gap-1">
                          {place.rating}
                          <FaStar />
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-center">No places available.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
