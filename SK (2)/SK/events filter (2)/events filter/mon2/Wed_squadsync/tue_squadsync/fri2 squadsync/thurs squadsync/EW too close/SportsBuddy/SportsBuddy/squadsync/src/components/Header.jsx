import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles.css";
import logo from "../assets/squadsync.png";
import avatar from "../assets/avatar.jpg";   // default avatar

function Header() {

  const [user, setUser] = useState(null);
  const [profilePic, setProfilePic] = useState(null);

  useEffect(() => {

    const username = localStorage.getItem("user");

    if(username){

      setUser(username);

      axios.get(`http://127.0.0.1:8000/api/profile/${username}/`)
      .then(res => {
        setProfilePic(res.data.profile_image);
      })
      .catch(err => console.log(err));

    }

  }, []);

  return (

    <div className="page-navbar">

      {/* LEFT SIDE LOGO */}
      <div className="nav-left">
        <img src={logo} alt="logo" className="nav-logo"/>
        <span className="nav-title">SquadSync</span>
      </div>

      {/* RIGHT SIDE NAV LINKS */}
      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/events">Events</Link>

        <Link to="/find-buddy">Find Buddy</Link>

        <Link to="/venues">Venues</Link>

        <Link to="/about">About Us</Link>

        {/* PROFILE IMAGE OR LOGIN */}

        {user ? (

  <Link to="/profile">
    <img
      src={
        profilePic
          ? `http://127.0.0.1:8000${profilePic}`
          : "https://cdn-icons-png.flaticon.com/512/847/847969.png"
      }
      alt="profile"
      style={{
        width:"38px",
        height:"38px",
        borderRadius:"50%",
        objectFit:"cover",
        border:"2px solid white",
        cursor:"pointer"
      }}
    />
  </Link>

) : (

          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

        )}

      </div>

    </div>

  );

}

export default Header;