import React, { useEffect, useState } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";


function ViewVenue() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [venue, setVenue] = useState(null);


  useEffect(() => {
    API.get(`venues/${id}/`)
      .then(res => {
        console.log("VENUE:", res.data);
        setVenue(res.data);
      })
      .catch(err => console.log(err));
  }, [id]);


  if (!venue) return <h2 style={{ color: "white" }}>Loading...</h2>;


  return (
    <div className="view-container">
        <Header />
      {/* IMAGE */}
      <img
        src={`http://127.0.0.1:8000${venue.image}`}
        alt=""
        className="view-image"
      />


      {/* DETAILS */}
      <div className="view-details">
        <h2>{venue.name}</h2>
        <p className="location">{venue.location}</p>
        <p className="price">₹{venue.price_per_hour}/hour</p>


        {/* FACILITIES */}
        <h3>Facilities</h3>
        <div className="facilities">
          {venue.facilities?.split(",").map((f, i) => (
            <span key={i}>{f}</span>
          ))}
        </div>


        {/* SLOTS */}
        <h3>Available Slots</h3>
        <div className="slots">
          {venue.slots?.map((s, i) => (
            <span
              key={i}
              className={s.is_booked ? "slot booked" : "slot"}
            >
              {s.time}
            </span>
          ))}
        </div>


        {/* BUTTON */}
        <button
          className="book-btn"
          onClick={() => navigate(`/book/${venue.id}`)}
        >
          Book Slot
        </button>


      </div>
      <Footer />
    </div>
  );
}


export default ViewVenue;