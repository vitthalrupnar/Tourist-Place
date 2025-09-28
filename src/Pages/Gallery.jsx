import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "../Styles/Gallery.module.css"; 
import Footer from "../Components/Footer";

const Gallery = () => {
  const [places, setPlaces] = useState([]);
  const API_URL = "http://localhost:3000/data";

  const fetchPlaces = async () => {
    try {
      const res = await axios.get(API_URL);
      setPlaces(res.data);
    } catch (err) {
      console.error("Error fetching gallery data:", err);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  return (
    <>
      <div className="container my-5">
      <h2 className="text-center mb-4">📸 Travel Gallery</h2>
      <div className="row">
        {places.length > 0 ? (
          places.map((place) => (
            <div key={place.id} className="col-md-4 mb-4">
              <div className={`card shadow-sm ${styles.galleryCard}`}>
                {place.image ? (
                  <img
                    src={place.image}
                    alt={place.name}
                    className={`card-img-top ${styles.galleryImage}`}
                  />
                ) : (
                  <div className="bg-secondary text-white d-flex align-items-center justify-content-center rounded" style={{ height: "250px" }}>
                    No Image
                  </div>
                )}
                <div className={`${styles.overlay}`}>
                  <h5 className="text-white">{place.name}</h5>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No images found.</p>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Gallery;
