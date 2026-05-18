import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Dashboard() {

  const navigate = useNavigate();
  const username = localStorage.getItem("user");

  const [stats, setStats] = useState({
    name: "",
    sport: "",
    rating: 0,
    feedback: 0,
    matches: 0,
    wins: 0,
    losses: 0,
    favorite_sport: "None",
    buddies: 0,
    events: 0,
    profile_image: null
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // 🔹 Fetch notifications from database
  const fetchNotifications = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/notifications/${username}/`
      );

      setNotifications(res.data);

    } catch (error) {

      console.error("Failed to load notifications", error);

    }

  };

  // 🔹 Fetch dashboard stats
  const fetchStats = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/dashboard/${username}/`
      );

      setStats(res.data);

    } catch (error) {

      console.error("Failed to load stats", error);

    } finally {
      setStatsLoading(false);
    }

  };

  // 🔹 Initial load
  useEffect(() => {

    if (!username) {
      navigate("/login");
      return;
    }

    fetchStats();
    fetchNotifications();

  }, [username, navigate]);

  useEffect(() => {
    if (!username) return;

    const socket = new WebSocket(
      `ws://127.0.0.1:8000/ws/notifications/${username}/`
    );

    socket.onopen = () => {
      console.log("Notification socket connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setNotifications((prev) => [
        { message: data.message || "New notification", is_read: false },
        ...prev
      ]);
    };

    socket.onerror = (error) => {
      console.log("Notification socket error", error);
    };

    socket.onclose = () => {
      console.log("Notification socket closed");
    };

    return () => socket.close();
  }, [username]);





  // 🔔 Toggle notification dropdown
  // const toggleNotifications = async () => {

  //   const newState = !showNotifications;
  //   setShowNotifications(newState);

  //   if (newState) {

  //     try {

  //       await axios.post(
  //         "http://127.0.0.1:8000/api/mark-notifications-read/",
  //         { username }
  //       );

  //       setNotifications(prev =>
  //         prev.map(n => ({ ...n, is_read: true }))
  //       );

  //     } catch (error) {
  //       console.log("Failed to mark notifications read");
  //     }

  //   }

  // };
const toggleNotifications = async () => {

  const newState = !showNotifications;
  setShowNotifications(newState);

  if (newState) {

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/mark-notifications-read/",
        { username }
      );

      await fetchNotifications();

    } catch (error) {
      console.log("Failed to mark notifications read");
    }

  }

};

  if (statsLoading) return <p style={{color:"white"}}>Loading dashboard...</p>;

  const winRate =
    stats.matches > 0
      ? Math.round((stats.wins / stats.matches) * 100)
      : 0;

  const unreadCount = notifications.reduce(
  (count, n) => (!n.is_read ? count + 1 : count),
  0
);


  return (

    <div className="dashboard-wrapper">
       <button
        className="home-btn-dashboard"
        onClick={() => navigate("/")}
      >
        Home
      </button>
      {/* 🔔 Notification Bell */}

      <div className="notification-container">

        <div
          className="notification-bell"
          onClick={toggleNotifications}
        >

          🔔

          {unreadCount > 0 && (
            <span className="notification-badge">
              {unreadCount}
            </span>
          )}

        </div>

        {showNotifications && (

          <div className="notification-dropdown">

            <h4>Notifications</h4>

            {notifications.length === 0 ? (

              <p className="no-notification">
                No notifications
              </p>

            ) : (

              notifications.map((n, index) => (

                <div
                  key={index}
                  className="notification-item"
                >
                  ⚡ {n.message}
                </div>

              ))

            )}

          </div>

        )}

      </div>


      {/* HERO PLAYER CARD */}

      <div className="hero-card">

        <div className="hero-left">

          <img
            src={
              stats.profile_image
                ? `http://127.0.0.1:8000${stats.profile_image}`
                : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="player"
            className="hero-avatar"
          />

          <div>

            <h2>{stats.name}</h2>
            <p className="hero-sport">
              {stats.sport} Player
            </p>

          </div>

        </div>

        <div className="hero-rating">
          ⭐ {stats.rating}
        </div>

      </div>


      {/* STATS */}

      <div className="dashboard-grid">

        <div className="dash-card glow1">
          <h4>Matches</h4>
          <p>{stats.matches}</p>
        </div>

        <div className="dash-card glow2">
          <h4>Wins</h4>
          <p>{stats.wins}</p>
        </div>

        <div className="dash-card glow3">
          <h4>Losses</h4>
          <p>{stats.losses}</p>
        </div>

        <div className="dash-card glow4">
          <h4>Buddies</h4>
          <p>{stats.buddies}</p>
        </div>

        <div className="dash-card glow5">
          <h4>Events</h4>
          <p>{stats.events}</p>
        </div>

        <div className="dash-card glow6">
          <h4>Feedback</h4>
          <p>{stats.feedback}</p>
        </div>

      </div>


      {/* PERFORMANCE */}

      <div className="performance-box">

        <h3>Win Rate</h3>

        <div className="circle">
          <span>{winRate}%</span>
        </div>

      </div>


      {/* FAVORITE SPORT */}

      <div className="fav-box">

        <h3>Favorite Sport</h3>
        <p>{stats.favorite_sport}</p>

      </div>

    </div>

  );

}

export default Dashboard;