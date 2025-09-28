import React from "react";
import styles from "../Styles/About.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../Components/Footer";

const About = () => {
  return (
    <>
          <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={`${styles.hero} text-center text-white d-flex align-items-center`}>
        <div className="container">
          <h1 className="display-4 fw-bold">About Us</h1>
          <p className="lead">Discover India’s beauty with Travel Explorer</p>
        </div>
      </section>

      {/* About Section */}
      <section className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              alt="Travel Explorer"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6 mt-4 mt-md-0">
            <h2 className="fw-bold">Who We Are</h2>
            <p className="text-muted">
              Travel Explorer is your trusted guide to explore the most
              beautiful destinations across India. From pristine beaches to
              serene hill stations, majestic temples, and historic monuments —
              we bring every destination closer to you.
            </p>
            <p className="text-muted">
              Our mission is to help travelers discover new places, plan their
              trips, and create unforgettable memories.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className={`${styles.missionSection} py-5`}>
        <div className="container">
          <div className="row text-center">
            <div className="col-md-6 mb-4">
              <div className="card h-100 shadow-sm border-0 rounded-3">
                <div className="card-body">
                  <h4 className="fw-bold">🌍 Our Mission</h4>
                  <p className="text-muted">
                    To inspire and guide travelers by providing authentic and
                    detailed information about India’s most beautiful tourist
                    destinations.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="card h-100 shadow-sm border-0 rounded-3">
                <div className="card-body">
                  <h4 className="fw-bold">✨ Our Vision</h4>
                  <p className="text-muted">
                    To become the most reliable travel platform for exploring
                    India, making every journey seamless, memorable, and
                    enriching for every traveler.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    <Footer />
    </>
  );
};

export default About;
