import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import badminton from "../assets/sports/badminton.jpg";
import cricket from "../assets/sports/cricket.jpg";
import football from "../assets/sports/football.jpg";
import swimming from "../assets/sports/swimming.jpg";
import tennis from "../assets/sports/tennis.jpg";
import tabletennis from "../assets/sports/tabletennis.jpg";


function Home() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/events/");
      const upcomingEvents = res.data.filter(event => {
        if (!event.date || !event.time) return true;
        return new Date(`${event.date}T${event.time}`) >= new Date();
      });
      setEvents(upcomingEvents);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  return (
    <div className="home-wrapper">
  <Header />
    
      {/* HERO */}
      <div className="home-hero">
        <h1>Find Your Perfect Sports Buddy</h1>
        <p className="hero-subtitle">
          Connect with players near you, join events, and never play alone again.
        </p>
      </div>

      {/* FEATURES */}
      <div className="home-features">
        <div className="feature-card">
          <h3>🤝 Find Buddies</h3>
          <p>Match with players based on skill level and interests.</p>
        </div>

        <div className="feature-card">
          <h3>🎉 Join Events</h3>
          <p>Discover local sports events happening near you.</p>
        </div>

        <div className="feature-card">
          <h3>📍 Play Nearby</h3>
          <p>Connect with people in your area and start playing.</p>
        </div>
      </div>


        {/* POPULAR SPORTS */}
<div className="popular-sports-section">

<h2 className="popular-title">Popular Sports</h2>
<div class="sports-container">
<div className="sport-card">
<img src={badminton} alt="Badminton"/>
<span>Badminton</span>
</div>

<div className="sport-card">
<img src={football} alt="Football"/>
<span>Football</span>
</div>

<div className="sport-card">
<img src={cricket} alt="Cricket"/>
<span>Cricket</span>
</div>

<div className="sport-card">
<img src={swimming} alt="Swimming"/>
<span>Swimming</span>
</div>

<div className="sport-card">
<img src={tennis} alt="Tennis"/>
<span>Tennis</span>
</div>

<div className="sport-card">
<img src={tabletennis} alt="Table Tennis"/>
<span>Table Tennis</span>
</div>
</div>
</div>

      {/* UPCOMING EVENTS SECTION */}
      <div className="home-events-section">

        <h2 className="dashboard-title">Upcoming Events</h2>

        {events.length === 0 ? (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No upcoming events yet.
          </p>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="event-card">

                <h3>{event.name}</h3>

                <p><b>Sport:</b> {event.sport}</p>

                <p><b>Date:</b> {event.date}</p>

                <p><b>Time:</b> {event.time}</p>

                <p><b>Location:</b> {event.location}</p>

                {/* <p><b>Entry Fee:</b> ₹{event.price}</p>

                <p><b>Capacity:</b> {event.capacity} Players</p> */}

                {/* <p><b>Skill Level:</b> {event.skill_level}</p> */}

                {/* <p><b>Contact:</b> {event.contact}</p> */}
                
        
<p>
  <b>Status:</b>{" "}
  {event.is_closed ? (
    <span style={{color:"red", fontWeight:"bold"}}>FULL</span>
  ) : (
    <span style={{color:"lightgreen", fontWeight:"bold"}}>OPEN</span>
  )}
</p>
                <p className="event-host">
                Hosted by: {event.creator} 
                </p>
              
              {/* PLAYER AVATAR STACK */}
{event.participant_profiles && event.participant_profiles.length > 0 && (

  <div style={{display:"flex", marginTop:"10px", alignItems:"center"}}>

    {event.participant_profiles.slice(0,4).map((player,index)=>(
      <img
        key={index}
        src={`http://127.0.0.1:8000${player.profile_pic}`}
        alt={player.username}
        style={{
          width:"32px",
          height:"32px",
          borderRadius:"50%",
          border:"2px solid white",
          marginLeft:"-8px",
          objectFit:"cover"
        }}
      />
    ))}

    {event.participant_profiles.length > 4 && (
      <span style={{marginLeft:"8px", fontWeight:"bold"}}>
        +{event.participant_profiles.length - 4}
      </span>
    )}

  </div>

)}
            <button
                  className="btn-match"
                  onClick={() => navigate(`/join-event/${event.id}`)}
                >
                  Join Event
                </button>

              </div>
            ))}
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
}

export default Home;





