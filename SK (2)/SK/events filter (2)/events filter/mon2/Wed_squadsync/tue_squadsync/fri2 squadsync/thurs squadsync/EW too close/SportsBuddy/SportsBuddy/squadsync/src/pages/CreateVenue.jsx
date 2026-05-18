import React, { useState } from "react";
import axios from "axios";
import API from "../api";
import "../styles.css";
import Header from "../components/Header";
import { showErrorToast, showSuccessToast } from "../utils/toastNotification";
import { useNavigate } from "react-router-dom";


function CreateVenue() {
  const navigate = useNavigate();


  const [venue, setVenue] = useState({
    name: "",
    location: "",
    price: "",
    facilities: "",
    slots: "",
    image: null
  });


  const handleChange = (e) => {
    setVenue({ ...venue, [e.target.name]: e.target.value });
  };


  const handleImage = (e) => {
    setVenue({ ...venue, image: e.target.files[0] });
  };


 const handleSubmit = async () => {
  if (!venue.name || !venue.location || !venue.price || !venue.image) {
    showErrorToast("Please fill all fields");
    return;
  }


  const formData = new FormData();


  formData.append("name", venue.name);
  formData.append("location", venue.location);
  formData.append("price_per_hour", Number(venue.price));
  formData.append("facilities", venue.facilities);
  formData.append("image", venue.image);
  formData.append("created_by", "Aman");


  venue.slots.split(",").forEach(slot => {
    if (slot.trim()) {
      formData.append("slots", slot.trim());
    }
  });


  try {
    const res = await API.post("venues/create/", formData);


    console.log(res.data);


    const venueId = res.data.id; // 🔥 get id


    showSuccessToast("✅ Venue Created!");


    // ✅ REDIRECT TO VIEW PAGE
    navigate(`/venue/${venueId}`);


  } catch (err) {
    console.log("ERROR:", err.response?.data);
    showErrorToast("❌ Error creating venue");
  }
};


  return (
    <div className="fform-container">
      <Header />
    <div className="form-container">
      <h2>Create Venue</h2>


      <input name="name" placeholder="Venue Name" onChange={handleChange} />
      <input name="location" placeholder="Location" onChange={handleChange} />
      <input name="price" placeholder="Price per hour" onChange={handleChange} />
      <input name="facilities" placeholder="Facilities (comma separated)" onChange={handleChange} />
      <input name="slots" placeholder="Slots (6-7AM,7-8AM)" onChange={handleChange} />
      <input type="file" onChange={handleImage} />


      <button onClick={handleSubmit}>Create Venue</button>
      </div>
    </div>
  );
}


export default CreateVenue;
