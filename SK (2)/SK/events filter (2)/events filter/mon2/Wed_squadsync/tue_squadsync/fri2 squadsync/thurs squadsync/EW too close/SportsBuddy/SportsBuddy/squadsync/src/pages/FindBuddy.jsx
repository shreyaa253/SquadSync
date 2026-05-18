import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

function FindBuddy() {

  const [buddies, setBuddies] = useState([]);
  const [search, setSearch] = useState("");
  const [userId, setUserId] = useState(null);
  
  const [sportFilter, setSportFilter] = useState("");
  const [ageFilter, setAgeFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const navigate = useNavigate();

  // ✅ Get logged-in user ID on component mount
  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");
      if (userData && userData !== "undefined" && userData !== null) {
        let id = null;
        
        // Try to parse as JSON first
        try {
          const parsed = JSON.parse(userData);
          id = parsed?.id || parsed?.user_id || parsed?.pk;
        } catch (jsonError) {
          // If JSON parsing fails, assume it's just the username/id as a string
          id = userData;
        }
        
        setUserId(id);
        console.log("Logged-in user ID:", id);
      }
    } catch (e) {
      console.error("Failed to get user data:", e);
    }
  }, []);

  useEffect(() => {

    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/login");
      return;
    }

    fetchBuddies();

  }, [navigate]);

  const fetchBuddies = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/find-buddies/"
      );

      setBuddies(res.data);

    } catch (error) {

      console.error("Error fetching buddies:", error);

    }

  };

  const filteredBuddies = buddies.filter((buddy) => {

    // Extract buddy ID/username from various possible fields
    const buddyId =
      buddy.user?.id ||
      buddy.user?.user_id ||
      buddy.user?.username ||
      buddy.user ||
      buddy.id ||
      buddy.username;
    
    console.log("Comparing - Buddy:", buddyId, "(Full buddy object:", buddy, ") Current User:", userId);
    
    // ✅ REMOVE SELF USER - Filter out the logged-in user
    if (userId && buddyId && String(buddyId).toLowerCase() === String(userId).toLowerCase()) {
      console.log("Filtered out user:", buddyId);
      return false;
    }

    return (

      buddy.full_name.toLowerCase().includes(search.toLowerCase()) &&

      (sportFilter === "" ||
        buddy.sport?.toLowerCase().includes(sportFilter.toLowerCase())) &&

      (ageFilter === "" ||
        Number(buddy.age) === Number(ageFilter)) &&

      (locationFilter === "" ||
        buddy.city?.toLowerCase().includes(locationFilter.toLowerCase())) &&

      (ratingFilter === "" ||
        Number(buddy.rating) >= Number(ratingFilter))

    );

  });

  return (

    <div className="find-container">

      <Header />
      {/* HERO SECTION */}
<div className="events-hero-pro-center-hero">

  <h1 className="events-hero-title-pro">
    Find Your Perfect <span>Sports Buddy.</span>
  </h1>

  <p className="events-hero-subtitle-pro">
    Connect with players who match your vibe, skill, and location — because great games start with the right people.
  </p>

  {/* <div className="events-hero-tags">
    <span>🤝 Team Up</span>
    <span>📍 Nearby Players</span>
    <span>🔥 Active Now</span>
  </div> */}

</div>
      {/* SEARCH BAR */}
      <div className="search-bar">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search by name "
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* FILTER SECTION */}
      <div className="filters">

        <input
          type="text"
          placeholder="Sport"
          value={sportFilter}
          onChange={(e) => setSportFilter(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={ageFilter}
          onChange={(e) => setAgeFilter(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />

        <input
          type="number"
          placeholder="Minimum Rating (1-5)"
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
        />

      </div>

      {/* CLEAR BUTTON */}
      <button
        className="clear-filters"
        onClick={() => {
          setSportFilter("");
          setAgeFilter("");
          setLocationFilter("");
          setRatingFilter("");
        }}
      >
        Clear Filters
      </button>

      {/* CARDS */}
      <div className="cards-container">

        {filteredBuddies.map((buddy) => {

          const buddyId = buddy.user?.id || buddy.user;
          const isCurrentUser =
            userId && String(buddyId) === String(userId);

          return (

            <div className="buddy-card" key={buddy.id}>

              <img
                src={
                  buddy.profile_image
                    ? `http://127.0.0.1:8000${buddy.profile_image}`
                    : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt={buddy.full_name}
              />

              {/* ✅ NAME + YOU TAG */}
              <h3>
                {buddy.full_name}
                {isCurrentUser && (
                  <span style={{
                    marginLeft: "8px",
                    background: "#00ffcc",
                    color: "#000",
                    padding: "2px 6px",
                    borderRadius: "6px",
                    fontSize: "12px"
                  }}>
                    You
                  </span>
                )}
              </h3>

              <p>{buddy.sport}</p>
              <p>{buddy.city}</p>
              <p>Age: {buddy.age}</p>
              <p>⭐ {buddy.rating}</p>

              <button
                className="connect-btn"
                onClick={() => navigate(`/profile/${buddy.user}`)}
              >
                View Profile
              </button>

              {/* ✅ CONNECT DISABLED FOR SELF */}
              <button
                className="connect-btn"
                disabled={isCurrentUser}
                style={{
                  opacity: isCurrentUser ? 0.5 : 1,
                  cursor: isCurrentUser ? "not-allowed" : "pointer"
                }}
                onClick={() => navigate(`/chat/${buddy.user}`)}
              >
                {isCurrentUser ? "You" : "Connect"}
              </button>

            </div>

          );

        })}

      </div>

    </div>

  );
}

export default FindBuddy;