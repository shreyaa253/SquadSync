import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Venues() {
  const [venues, setVenues] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("venues/")
      .then(res => setVenues(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="page-container">

      <Header />

      {/* HERO SECTION */}
      <div className="events-hero-pro center-hero">

        <h1 className="events-hero-title-pro">
          Discover Amazing <span>Venues.</span>
        </h1>

        <p className="events-hero-subtitle-pro">
          Find the perfect place to play, compete, and create unforgettable matches.
        </p>

        <div className="events-hero-tags">
          <span>🏟️ Top Locations</span>
          <span>📍 Nearby Venues</span>
          <span>⚡ Instant Booking</span>
        </div>

        <button
          className="hero-create-btn"
          onClick={() => navigate("/create-venue")}
        >
          ➕ Create Venue
        </button>

      </div>

      {/* VENUES GRID */}
      <div className="card-container">

        {venues.map((v) => (

          <div className="event-card" key={v.id}>

            {/* IMAGE */}
            <div className="venue-img-box">
              <img
                src={
                  v.image
                    ? `http://127.0.0.1:8000${v.image}`
                    : "https://via.placeholder.com/300"
                }
                alt=""
              />

              <div className="venue-price">
                ₹{v.price_per_hour}/hr
              </div>
            </div>

            {/* INFO */}
            <h3>{v.name}</h3>
            <p>📍 {v.location}</p>

            <button
              className="btn-match"
              onClick={() => navigate(`/venue/${v.id}`)}
            >
              View Venue
            </button>

          </div>

        ))}

      </div>
<Footer />
    </div>
  );
}

export default Venues;