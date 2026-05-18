import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { showSuccessToast, showErrorToast } from "../utils/toastNotification";

function Profile() {

  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState(null);

  const username = localStorage.getItem("user");

  useEffect(() => {

    if (!username) {
      navigate("/login");
      return;
    }

    fetchProfile();

  }, [username, navigate]);

  const fetchProfile = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/profile/${username}/`
      );

      setProfile(res.data);
      setEditForm({
        full_name: res.data.full_name,
        sport: res.data.sport,
        city: res.data.city,
        age: res.data.age
      });

    } catch (error) {

      console.error("Profile fetch error:", error);

      // If profile doesn't exist → redirect to create profile
      navigate("/create-profile");

    }

  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm({
      ...editForm,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setProfileImageFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onload = () => {
      setProfileImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("full_name", editForm.full_name);
      formData.append("sport", editForm.sport);
      formData.append("city", editForm.city);
      formData.append("age", editForm.age);
      formData.append("username", username);

      // Add image if a new one was selected
      if (profileImageFile) {
        formData.append("profile_image", profileImageFile);
      }

      const res = await axios.put(
        `http://127.0.0.1:8000/api/profile/${username}/`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setProfile(res.data);
      setProfileImageFile(null);
      setProfileImagePreview(null);
      setIsEditing(false);
      showSuccessToast("Profile updated successfully!");

    } catch (error) {
      console.error("Error updating profile:", error);
      showErrorToast("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditForm({
      full_name: profile.full_name,
      sport: profile.sport,
      city: profile.city,
      age: profile.age
    });
    setProfileImageFile(null);
    setProfileImagePreview(null);
    setIsEditing(false);
  };

  if (!profile) {
    return (
      <p style={{ textAlign: "center", marginTop: "40px" }}>
        Loading...
      </p>
    );
  }

  return (
    
    <div className="center-wrapper">
      <Header />
      <div className="card-glass text-center">
      
        <h4 className="profile-title">My Profile</h4>

        <img
          src={
            profileImagePreview || (profile.profile_image
              ? `http://127.0.0.1:8000${profile.profile_image}`
              : "https://cdn-icons-png.flaticon.com/512/149/149071.png")
          }
          alt="profile"
          className="profile-image"
        />

        {isEditing && (
          <div style={{ marginBottom: "15px" }}>
            <label htmlFor="image-upload" style={{ color: "#e0aaff", marginBottom: "8px", display: "block" }}>
              Change Profile Picture
            </label>
            <input
              id="image-upload"
              type="file"
              onChange={handleImageChange}
              accept="image/*"
              className="edit-input"
              style={{ padding: "6px" }}
            />
          </div>
        )}

        {isEditing ? (
          <div>
            <input
              type="text"
              name="full_name"
              value={editForm.full_name}
              onChange={handleEditChange}
              className="edit-input"
              placeholder="Full Name"
            />
            
            <input
              type="text"
              name="sport"
              value={editForm.sport}
              onChange={handleEditChange}
              className="edit-input"
              placeholder="Sport"
            />
            
            <input
              type="text"
              name="city"
              value={editForm.city}
              onChange={handleEditChange}
              className="edit-input"
              placeholder="City"
            />
            
            <input
              type="number"
              name="age"
              value={editForm.age}
              onChange={handleEditChange}
              className="edit-input"
              placeholder="Age"
            />
          </div>
        ) : (
          <div>
            <h5 className="profile-name">{profile.full_name}</h5>
            <p className="profile-username">Sport: {profile.sport}</p>
            <p className="profile-email">City: {profile.city}</p>
            <p className="profile-email">Age: {profile.age}</p>
          </div>
        )}

        <div className="profile-button-group">
          {isEditing ? (
            <>
              <button
                className="btn-match profile-btn"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
              <button
                className="btn-match profile-btn"
                onClick={handleCancel}
                style={{ backgroundColor: "#666" }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className="btn-match profile-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
              <button
                className="btn-match profile-btn"
                onClick={() => navigate("/dashboard")}
              >
                Go to Dashboard
              </button>
            </>
          )}

          <button
            className="btn-match profile-btn"
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/login");
            }}
            style={{ backgroundColor: "#cc0000" }}
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Profile;