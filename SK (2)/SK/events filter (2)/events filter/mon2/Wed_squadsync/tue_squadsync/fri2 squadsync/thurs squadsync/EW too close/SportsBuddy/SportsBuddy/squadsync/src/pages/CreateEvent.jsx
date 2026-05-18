import axios from "axios";
import React, { useEffect, useState } from "react";
import "../styles.css";
import Header from "../components/Header";
import { showErrorToast, showInfoToast, showSuccessToast } from "../utils/toastNotification";

function Events() {

  const [events, setEvents] = useState([]);

  const [name, setName] = useState("");
  const [sport, setSport] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [capacity, setCapacity] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [equipment, setEquipment] = useState("");
  const [contact, setContact] = useState("");
  const [details, setDetails] = useState("");

  const [errors, setErrors] = useState({});

  const username = localStorage.getItem("user");

  const today = new Date().toISOString().split("T")[0];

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

  const validate = () => {

    let newErrors = {};

    if (!/^[A-Za-z ]{3,50}$/.test(sport)) {
      newErrors.sport = "Sport must contain letters only";
    }

    if (!/^[A-Za-z0-9 ,.-]{3,100}$/.test(location)) {
      newErrors.location = "Enter a valid location";
    }

    if (price && price < 0) {
      newErrors.price = "Price cannot be negative";
    }

    if (capacity < 2 || capacity > 100) {
      newErrors.capacity = "Players must be between 2 and 100";
    }

    if (!/^[6-9]\d{9}$/.test(contact)) {
      newErrors.contact = "Enter valid 10 digit contact number";
    }

    if (!date) {
      newErrors.date = "Please select a date";
    }

    if (!time) {
      newErrors.time = "Please select time";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = async (e) => {

    e.preventDefault();

    if (!validate()) return;

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/create-event/",
        {
          creator: username,
          name: name,
          sport: sport,
          date: date,
          time: time,
          location: location,
          price: price,
          capacity: capacity,
          skill_level: skillLevel,
          description: details,
          equipment: equipment,
          contact: contact
        }
      );

      showSuccessToast("Event Created Successfully 🎉");

      fetchEvents();

      setName("");
      setSport("");
      setDate("");
      setTime("");
      setLocation("");
      setPrice("");
      setCapacity("");
      setSkillLevel("");
      setEquipment("");
      setContact("");
      setDetails("");

      setErrors({});

    } catch (error) {
      console.error(error);
      showErrorToast("Error creating event");
    }
  };

  // const handleCancel = async (id) => {

  //   const confirmDelete = window.confirm(
  //     "Are you sure you want to cancel this event?"
  //   );

  //   if (!confirmDelete) return;

  //   try {

  //     await axios.delete(
  //       `http://127.0.0.1:8000/api/delete-event/${id}/`
  //     );

  //     fetchEvents();

  //   } catch (error) {
  //     console.error(error);
  //     alert("Failed to cancel event");
  //   }
  // };


const handleCancel = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to cancel this event?"
  );

  if (!confirmDelete) return;

  try {

    await axios.delete(
      `http://127.0.0.1:8000/api/delete-event/${id}/`,
      {
        data: {
          username: username
        }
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
        username: username,
        event_id: eventId
      }
    );

    if(res.data.success){
      showSuccessToast("Joined Event Successfully ✅");
      fetchEvents();
    }
    else{
      showInfoToast(res.data.message);
    }

  } catch (error) {

    console.error(error);
    showErrorToast("Failed to join event");

  }

};
  return (

    <div className="page-container">
      <Header />
      <div className="center-wrapper">

        <div className="card-glass create-event-card">

          <h3>Create New Event</h3>

          <form onSubmit={handleCreate} className="form-wrapper">

            <input
              type="text"
              placeholder="Event Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Sport (Cricket, Football...)"
              value={sport}
              onChange={(e)=>setSport(e.target.value)}
              required
            />
            {errors.sport && <p className="error">{errors.sport}</p>}

            <input
              type="date"
              min={today}
              value={date}
              onChange={(e)=>setDate(e.target.value)}
              required
            />
            {errors.date && <p className="error">{errors.date}</p>}

            <input
              type="time"
              value={time}
              onChange={(e)=>setTime(e.target.value)}
              required
            />
            {errors.time && <p className="error">{errors.time}</p>}

            <input
              type="text"
              placeholder="Location (address,city)"
              value={location}
              onChange={(e)=>setLocation(e.target.value)}
              required
            />
            {errors.location && <p className="error">{errors.location}</p>}

            <input
                      type="number"
                      placeholder="Entry Price (₹)"
                      value={price}
                      onChange={(e) => {
                        const value = e.target.value;

                        if (value < 0) {
                          setErrors({ ...errors, price: "Price cannot be negative" });
                        } 
                        else if (value > 10000) {
                          setErrors({ ...errors, price: "Price too high" });
                        } 
                        else {
                          setErrors({ ...errors, price: "" });
                          setPrice(value);
                        }
                      }}
                      min="0"
                      max="1000"
                    />

{errors.price && <p className="error">{errors.price}</p>}

            <input
              type="number"
              placeholder="Max Players Capacity"
              value={capacity}
              onChange={(e)=>setCapacity(e.target.value)}
              min="2"
              max="25"
              required
            />
            {errors.capacity && <p className="error">{errors.capacity}</p>}

           <select
  value={skillLevel || ""}
  onChange={(e) => setSkillLevel(e.target.value)}
  required
>
  <option value="" disabled hidden>Skill Level</option>
  <option value="Beginner">Beginner</option>
  <option value="Intermediate">Intermediate</option>
  <option value="Advanced">Advanced</option>
</select>

            <input
              type="text"
              placeholder="Equipment Required"
              value={equipment}
              onChange={(e)=>setEquipment(e.target.value)}
            />

            <input
              type="tel"
              placeholder="Contact Number"
              value={contact}
              onChange={(e)=>setContact(e.target.value)}
              required
            />
            {errors.contact && <p className="error">{errors.contact}</p>}

            <textarea
              placeholder="Details"
              value={details}
              onChange={(e)=>setDetails(e.target.value)}
            />

            <button className="btn-match">
              Create Event
            </button>

          </form>

        </div>

      </div>

      {events.length === 0 ? (
        <p style={{textAlign:"center",marginTop:"30px",color:"white"}}>
          No events available yet.
        </p>
      ) : (

        <div className="events-grid">

          {events.map((event)=> (

            <div key={event.id} className="event-card">

              <h3>{event.name}</h3>

              <p><b>Sport:</b> {event.sport}</p>

              <p><b>Date:</b> {event.date}</p>

              <p><b>Time:</b> {event.time}</p>

              <p><b>Location:</b> {event.location}</p>

              {/* <p><b>Capacity:</b> {event.capacity}</p>

              {event.description && <p>{event.description}</p>}

              <p className="event-host">
                Hosted by: {event.creator}
              </p>

              <button
                className="btn-cancel"
                onClick={()=>handleCancel(event.id)}
              >
                Cancel Event
              </button> */}
              <p><b>Capacity:</b> {event.capacity}</p>

<p><b>Joined Players:</b> {event.participants}</p>

<p><b>Remaining Players:</b> {event.remaining_players}</p>

<p>
  <b>Status:</b>{" "}
  {event.is_closed ? (
    <span style={{color:"red", fontWeight:"bold"}}>FULL</span>
  ) : (
    <span style={{color:"lightgreen", fontWeight:"bold"}}>OPEN</span>
  )}
</p>

{event.description && <p>{event.description}</p>}

{/* <p className="event-host">
  Hosted by: {event.creator}
</p> */}
<p className="event-host">
Hosted by: {event.creator} {event.creator === username && "(You)"}
</p>




{/* PLAYER PFP STACK */}
{event.participant_profiles && event.participant_profiles.length > 0 && (

  <div style={{display:"flex", marginTop:"10px", alignItems:"center"}}>

    {event.participant_profiles.slice(0,4).map((player,index)=>(
      <img
        key={index}
        // src={player.profile_pic}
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





{/* {event.creator === username && !event.is_closed && (
  <button
    className="btn-cancel"
    onClick={() => handleCancel(event.id)}
  >
    Cancel Event
  </button>
)} */}
{/* {event.creator === username ? (

  <button
    className="btn-cancel"
    onClick={() => handleCancel(event.id)}
  >
    Cancel Event
  </button>

) : (

  <button className="btn-join">
    Join Event
  </button>

)} */}
{/* {event.creator?.toLowerCase().trim() === username?.toLowerCase().trim() && !event.is_closed && (
  <button
    className="btn-cancel"
    onClick={() => handleCancel(event.id)}
  >
    Cancel Event
  </button>
)} */}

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
    onClick={() => handleJoin(event.id)}
  >
    Join Event
  </button>

)}

{/* {event.is_closed && (
  <button className="btn-cancel" disabled>
    Event Full
  </button>
)} */}

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default Events;