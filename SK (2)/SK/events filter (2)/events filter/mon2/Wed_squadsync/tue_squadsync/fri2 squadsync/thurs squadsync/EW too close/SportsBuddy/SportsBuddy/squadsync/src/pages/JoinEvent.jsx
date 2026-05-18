import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles.css";
import Header from "../components/Header";
import { showErrorToast, showInfoToast, showSuccessToast } from "../utils/toastNotification";

function JoinEvent() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);

  // ✅ STATES
  const [agree, setAgree] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const username = localStorage.getItem("user");

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/event/${id}/`
      );
      setEvent(res.data);
    } catch (error) {
      console.error(error);
      showErrorToast("Event not found");
    }
  };

  const handleJoin = async () => {

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/api/join-event/",
        {
          username: username,
          event_id: id
        }
      );

      if (res.data.success) {
        showSuccessToast("Successfully joined event 🎉");
        navigate("/");
      } else {
        showInfoToast(res.data.message);
      }

    } catch (error) {
      console.error(error);
      showErrorToast("Failed to join event");
    }
  };

  if (!event) {
    return <p style={{textAlign:"center",marginTop:"80px"}}>Loading...</p>;
  }

  return (

    <div className="center-wrapper">

      <Header />

      <div className="card-glass text-center join-event-card">

        <h2 className="profile-title">{event.name}</h2>

        <p><b>Sport:</b> {event.sport}</p>
        <p><b>Date:</b> {event.date}</p>
        <p><b>Time:</b> {event.time}</p>
        <p><b>Location:</b> {event.location}</p>
        <p><b>Entry Fee:</b> ₹{event.price}</p>
        <p><b>Players:</b> {event.participants}/{event.capacity}</p>
        <p><b>Skill Level:</b> {event.skill_level}</p>

        {event.description && (
          <p><b>Description:</b> {event.description}</p>
        )}

        <p><b>Hosted by:</b> {event.creator}</p>

        {/* ✅ TERMS SECTION */}
        <div className="terms-box">

          <h4>Terms & Conditions</h4>

          {/* <p className="terms-preview">
            Please read and accept the terms before joining this event.
          </p> */}

          <span
            className="terms-link"
            onClick={() => setShowTerms(true)}
          >
            View Full Terms
          </span>

          <div className="terms-agree">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label>I agree to the Terms & Conditions</label>
          </div>

          {/* ✅ MESSAGE WHEN NOT CHECKED */}
          {!agree && (
            <p className="error">
              Please accept Terms & Conditions to enable joining
            </p>
          )}

        </div>

        {/* ✅ JOIN BUTTON DISABLED */}
        <button
          className="btn-match"
          style={{marginTop:"20px"}}
          onClick={handleJoin}
          disabled={!agree}
        >
          Join Event
        </button>

        <button
          className="btn-cancel"
          style={{marginTop:"10px"}}
          onClick={()=>navigate(-1)}
        >
          Back
        </button>

      </div>

      {/* ✅ MODAL */}
      {showTerms && (
        <div className="modal-overlay">

          <div className="modal-box">

            <div className="modal-header">
              <h3>Terms & Conditions</h3>
              <span
                className="close-btn"
                onClick={() => setShowTerms(false)}
              >
                ✖
              </span>
            </div>

            <div className="modal-content">
              <p>1. You participate at your own risk.</p>
              <p>2. Follow fair play and respect all players.</p>
              <p>3. No refunds unless specified by host.</p>
              <p>4. Be punctual for the event.</p>
              <p>5. Platform is not responsible for injuries or disputes.</p>
              <p>6. Misconduct may result in removal.</p>
              <p>7. Follow all instructions from event organizer.</p>
              <p>8. Any damage to property is your responsibility.</p>
              <p>9. Fake bookings may lead to account ban.</p>
              <p>10. By joining, you agree to all conditions.</p>
            </div>

            <button
              className="btn-match"
              onClick={() => setShowTerms(false)}
              style={{marginTop:"15px"}}
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default JoinEvent;