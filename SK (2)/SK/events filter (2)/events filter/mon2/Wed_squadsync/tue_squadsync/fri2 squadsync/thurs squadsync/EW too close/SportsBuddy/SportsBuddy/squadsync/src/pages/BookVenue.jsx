import React, { useState, useEffect } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { showSuccessToast } from "../utils/toastNotification";


function BookVenue() {
  const { id } = useParams();
  const navigate = useNavigate();


  const [form, setForm] = useState({
    date: "",
    slot: "",
    players: "",
    payment: ""
  });


  const [error, setError] = useState("");
  const [slotStatus, setSlotStatus] = useState({});


  const slots = [
    "6-7 AM",
    "7-8 AM",
    "5-6 PM",
    "6-7 PM",
    "7-8 PM"
  ];


  const today = new Date().toISOString().split("T")[0];


  // 🔥 FETCH SLOTS FUNCTION
  const fetchSlots = async () => {
    if (!form.date) return;


    try {
      const res = await API.get(
        `venues/${id}/slots/?date=${form.date}`
      );


      const formatted = {};
      res.data.forEach((s) => {
        formatted[s.slot] = s.is_full;
      });


      setSlotStatus(formatted);


    } catch (err) {
      console.log("Slot fetch error", err);
    }
  };


  // 🔁 AUTO REFRESH SLOTS
  useEffect(() => {
    if (!form.date) return;


    fetchSlots(); // initial load


    const interval = setInterval(() => {
      fetchSlots(); // refresh every 5 sec
    }, 5000);


    return () => clearInterval(interval);
  }, [form.date, id]);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };


  const handleSlotSelect = (slot) => {
    if (slotStatus[slot]) return; // 🚫 FULL


    setForm({ ...form, slot });
    setError("");
  };


  const validateForm = () => {
    if (!form.date) return "Date is required";
    if (form.date < today) return "Past date not allowed";
    if (!form.slot) return "Select a slot";


    if (!form.players) return "Enter players";


    if (!Number.isInteger(Number(form.players)) || Number(form.players) <= 0)
      return "Players must be valid";


    if (Number(form.players) > 22)
      return "Max 22 players allowed";


    if (!form.payment) return "Select payment";


    return null;
  };


  const handleBook = async () => {
    const validationError = validateForm();


    if (validationError) {
      setError(validationError);
      return;
    }


    try {
      await API.post("venues/book/", {
        venue: id,
        user: localStorage.getItem("username"),
        date: form.date,
        slot: form.slot,
        players: Number(form.players),
        payment_status: form.payment
      });


      showSuccessToast("✅ Booking Confirmed!");


      // reset slot selection
      setForm({ ...form, slot: "" });


      // 🔥 refresh slots immediately
      fetchSlots();


    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("❌ Booking failed");
      }
    }
  };


  return (
    <div className="page">
      <Header />


      <div className="form-container">
        <h2>Book Venue</h2>


        {error && <p className="error">{error}</p>}


        {/* 📅 DATE */}
        <input
          type="date"
          name="date"
          value={form.date}
          min={today}
          onChange={handleChange}
        />


        {/* 🕒 SLOT CARDS */}
        <div className="slot-cards-container">
          <p>Select Slot:</p>


          <div className="slot-cards">
            {slots.map((s) => {
              const isFull = slotStatus[s];


              return (
                <div
                  key={s}
                  className={`slot-card
                    ${form.slot === s ? "active" : ""}
                    ${isFull ? "full" : "available"}
                  `}
                  onClick={() => !isFull && handleSlotSelect(s)}
                >
                  <h4>{s}</h4>
                  <p>{isFull ? "Full ❌" : "Available ✅"}</p>
                </div>
              );
            })}
          </div>
        </div>


        {/* 👥 PLAYERS */}
        <input
          name="players"
          type="number"
          min="1"
          max="22"
          placeholder="Number of Players"
          value={form.players}
          onChange={handleChange}
        />


        {/* 💳 PAYMENT */}
        <select
          name="payment"
          value={form.payment}
          onChange={handleChange}
        >
          <option value="" disabled hidden>Select Payment</option>
          <option value="Online">Online</option>
          <option value="Cash">Cash</option>
        </select>


        <button onClick={handleBook}>Confirm Booking</button>
      </div>
      <Footer />
    </div>
  );
}


export default BookVenue;
