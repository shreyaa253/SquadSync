import axios from "axios";
import React, { useEffect, useState } from "react";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { showErrorToast, showInfoToast, showSuccessToast } from "../utils/toastNotification";
import { useNavigate } from "react-router-dom";

function Events() {

  const [events, setEvents] = useState([]);

  const [region, setRegion] = useState("");
  const [sportFilter, setSportFilter] = useState("");

  const navigate = useNavigate();

  const username = localStorage.getItem("user");

  useEffect(() => {
    if (!username) {
      showErrorToast("Please login first");
      return;
    }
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
      console.error(error);
      showErrorToast("Failed to load events");
    }
  };

  const handleCancel = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to cancel this event?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/delete-event/${id}/`,
        {
          data: { username }
        }
      );
      fetchEvents();
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to cancel event");
    }
  };

  const handleJoin = async (eventId) => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/join-event/",
        {
          username,
          event_id: eventId
        }
      );

      if (res.data.success) {
        showSuccessToast("Joined Event Successfully ✅");
        fetchEvents();
      } else {
        showInfoToast(res.data.message);
      }

    } catch (error) {
      console.error(error);
      showErrorToast("Failed to join event");
    }
  };

  const filteredEvents = events.filter((event) => {
    return (
      (sportFilter === "" ||
        event.sport?.toLowerCase().includes(sportFilter.toLowerCase())) &&
      (region === "" ||
        event.location?.toLowerCase().includes(region.toLowerCase()))
    );
  });

  return (

    <div className="page-container">

      <Header />

      {/* HERO */}
      <div className="events-hero-pro">
        <div className="events-hero-inner">
          <div className="events-hero-left">

            <h1 className="events-hero-title-pro">
              Play. Compete. <span>Connect.</span>
            </h1>

            <p className="events-hero-subtitle-pro">
              Discover nearby sports events, meet new players, and build your dream squad.
            </p>

            <div className="events-hero-tags">
              <span>⚡ Live Events</span>
              <span>📍 Nearby Matches</span>
              <span>🏆 Competitive Play</span>
            </div>

            <button
              className="hero-create-btn"
              onClick={() => navigate("/create-event")}
            >
              🚀 Create Your Event
            </button>

          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="ss-events-filters">

        <select value={region} onChange={(e)=>setRegion(e.target.value)}>
          <option value="">All Regions</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Delhi">Delhi</option>
          <option value="Pune">Pune</option>
          <option value="Jaipur">Jaipur</option>
          <option value="Kolkata">Kolkata</option>
        </select>

        <select value={sportFilter} onChange={(e)=>setSportFilter(e.target.value)}>
          <option value="">All Sports</option>
          <option value="Cricket">Cricket</option>
          <option value="Football">Football</option>
          <option value="Badminton">Badminton</option>
          <option value="Basketball">Basketball</option>
          <option value="Tennis">Tennis</option>
        </select>

      </div>

      {/* EVENTS */}

      {filteredEvents.length === 0 ? (
        <p className="no-events-text">
          No events available yet.
        </p>
      ) : (

        <div
          style={{
            width: "100%",
            overflow: "hidden"
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",   // ✅ no scrolling animation
              gap: "25px"
            }}
          >

            {filteredEvents.map((event)=> (

              <div key={event.id} className="event-card">

                <h3>{event.name}</h3>

                <p><b>Sport:</b> {event.sport}</p>
                <p><b>Date:</b> {event.date}</p>
                <p><b>Time:</b> {event.time}</p>
                <p><b>Location:</b> {event.location}</p>

                <p><b>Capacity:</b> {event.capacity}</p>
                <p><b>Joined Players:</b> {event.participants}</p>
                <p><b>Remaining:</b> {event.remaining_players}</p>

                <p>
                  <b>Status:</b>{" "}
                  {event.is_closed ? (
                    <span style={{color:"red", fontWeight:"bold"}}>FULL</span>
                  ) : (
                    <span style={{color:"lightgreen", fontWeight:"bold"}}>OPEN</span>
                  )}
                </p>

                {event.description && <p>{event.description}</p>}

                <p className="event-host">
                  Hosted by: {event.creator} {event.creator === username && "(You)"}
                </p>

                {event.participant_profiles && event.participant_profiles.length > 0 && (

                  <div style={{display:"flex", marginTop:"10px"}}>

                    {event.participant_profiles.slice(0,4).map((player,index)=>(
                      <img
                        key={index}
                        src={`http://127.0.0.1:8000${player.profile_pic}`}
                        alt=""
                        style={{
                          width:"32px",
                          height:"32px",
                          borderRadius:"50%",
                          border:"2px solid white",
                          marginLeft:"-8px"
                        }}
                      />
                    ))}

                  </div>

                )}

                {event.creator?.toLowerCase().trim() === username?.toLowerCase().trim() ? (

                  <button
                    className="btn-cancel"
                    onClick={() => handleCancel(event.id)}
                  >
                    Cancel Event
                  </button>

                ) : event.is_closed ? (

                  <button className="btn-cancel" disabled>
                    Event Full
                  </button>

                ) : (

                  <button
                    className="btn-match"
                    onClick={() => navigate(`/join-event/${event.id}`)}
                  >
                    Join Event
                  </button>

                )}

              </div>

            ))}

          </div>

        </div>

      )}
<Footer />
    </div>

  );
}

export default Events;