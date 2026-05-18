import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import { showErrorToast, showSuccessToast, showInfoToast } from "../utils/toastNotification";

function ViewProfile() {

  const { username } = useParams();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [rating, setRating] = useState("");
  const [feedback, setFeedback] = useState("");
  const [avgRating, setAvgRating] = useState(0);
  const [ratingCount, setRatingCount] = useState(0);

  const currentUser = localStorage.getItem("user");

  useEffect(() => {

    if (!currentUser) {
      navigate("/login");
      return;
    }

    loadProfile();

  }, [username]);


  const loadProfile = async () => {
    await fetchProfile();
    await fetchPlayerRating();
  };


  const fetchProfile = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/view-profile/${username}/`
      );

      setProfile(res.data);

    } catch (error) {

      console.log(error);
      showErrorToast("Profile not found");

    }

  };


  const fetchPlayerRating = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/social/player-rating/${username}/`
      );

      setAvgRating(res.data.average);
      setRatingCount(res.data.count);

    } catch (error) {

      console.log(error);

    }

  };


  const handleConnect = async () => {

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/api/connect/",
        {
          sender: currentUser,
          receiver: username
        }
      );

      if (res.data.success) {
        navigate(`/chat/${username}`);
      }

    } catch (error) {

      console.log(error);

    }

  };


  const handleFollow = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/social/follow/",
        {
          follower: currentUser,
          following: username
        }
      );

      showSuccessToast("Buddy Added 👥");

    } catch (error) {

      console.log(error);
      showErrorToast("Error adding buddy");

    }

  };


  const handleRating = async () => {

    if (!rating) {
      showErrorToast("Please select a rating");
      return;
    }

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/social/rate/",
        {
          sender: currentUser,
          player: username,
          rating: rating
        }
      );

      showSuccessToast("Rating submitted ⭐");

      setRating("");
      fetchPlayerRating();

    } catch (error) {

      console.log(error);
      showErrorToast("Rating failed");

    }

  };


  const handleFeedback = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/social/feedback/",
        {
          sender: currentUser,
          receiver: username,
          message: feedback
        }
      );

      setFeedback("");
      showSuccessToast("Feedback Sent 💬");

    } catch (error) {

      console.log(error);

    }

  };


  if (!profile) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }


return (

  <div className="profile-page">

    <Header />

    <div className="profile-horizontal-card">

      {/* LEFT SIDE */}
      <div className="profile-left">

        <img
          src={
            profile.profile_image
              ? `http://127.0.0.1:8000${profile.profile_image}`
              : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="profile"
          className="profile-avatar"
        />

        <h2>{profile.full_name}</h2>
        <p className="username">@{username}</p>

        <div className="player-rating">
          <strong>Rating</strong>
          <p className="rating-value">
            {avgRating ? `⭐ ${avgRating.toFixed(1)}` : "No rating"}
          </p>
          <span className="rating-count">{ratingCount} reviews</span>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="profile-right">

        <div className="profile-info">

          <div>
            <strong>Sport</strong>
            <p>{profile.sport}</p>
          </div>

          <div>
            <strong>City</strong>
            <p>{profile.city}</p>
          </div>

          <div>
            <strong>Age</strong>
            <p>{profile.age}</p>
          </div>

        </div>

        <div className="profile-actions">

          <button className="btn-primary" onClick={handleConnect}>
            Connect 🤝
          </button>

          <button className="btn-secondary" onClick={handleFollow}>
            Add Buddy 👥
          </button>

        </div>

        {/* Rating */}
        <div className="rating-box">

          <h4>Rate Player ⭐</h4>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            {/* <option value="">Select Rating</option> */}
            <option value="" disabled hidden>Select Rating</option>
            <option value="1">1 ⭐</option>
            <option value="2">2 ⭐</option>
            <option value="3">3 ⭐</option>
            <option value="4">4 ⭐</option>
            <option value="5">5 ⭐</option>
          </select>

          <button className="btn-primary" onClick={handleRating}>
            Submit Rating
          </button>

        </div>

        {/* Feedback */}
        <div className="feedback-box">

          <h4>Send Feedback 💬</h4>

          <textarea
            placeholder="Write your feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />

          <button className="btn-primary" onClick={handleFeedback}>
            Submit
          </button>

        </div>

        <button className="btn-back" onClick={() => navigate(-1)}>
          Back
        </button>

      </div>

    </div>

  </div>

);

}

export default ViewProfile;