import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import { showErrorToast, showSuccessToast } from "../utils/toastNotification";

function CreateProfile() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    sport: "",
    city: "",
    age: ""
  });

  const [profileImage, setProfileImage] = useState("");
  const [profileImageFile, setProfileImageFile] = useState(null);

  const username = localStorage.getItem("user");

  // 🔒 Protect page + prevent duplicate profile creation
  useEffect(() => {

    if (!username) {
      navigate("/login");
      return;
    }

    checkProfile();

  }, [username]);

  const checkProfile = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/check-profile/${username}/`
      );

      if (res.data.hasProfile) {

        // If profile already exists → redirect
        navigate("/profile");

      }

    } catch (error) {

      console.error(error);

    }

  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setProfileImageFile(file);

    const reader = new FileReader();

    reader.onload = () => {
      setProfileImage(reader.result);
    };

    reader.readAsDataURL(file);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!form.fullName || !form.sport || !form.city || !form.age) {
      showErrorToast("Please fill all fields");
      return;
    }

    const formData = new FormData();

    formData.append("username", username);
    formData.append("full_name", form.fullName);
    formData.append("sport", form.sport);
    formData.append("city", form.city);
    formData.append("age", form.age);

    if (profileImageFile) {
      formData.append("profile_image", profileImageFile);
    }

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/api/create-profile/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      if (response.data.success) {

        showSuccessToast("Profile Created Successfully ✅");

        navigate("/profile");

      } else {

        showErrorToast(response.data.message || "Profile already exists");

        navigate("/profile");

      }

    } catch (error) {

      console.error(error.response?.data || error);
      showErrorToast("Error creating profile");

    }

  };

  return (
    <div className="center-wrapper">

      <div className="card-glass text-center">

        <h4 className="mb-3 text-purple">Create Profile</h4>

        <img
          src={
            profileImage ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="profile"
          style={{
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            border: "3px solid #9d4edd",
            cursor: "pointer"
          }}
          onClick={() => document.getElementById("fileInput").click()}
        />

        <input
          type="file"
          hidden
          id="fileInput"
          onChange={handleImage}
        />

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          style={{ width: "100%", marginTop: "20px" }}
        />

        <input
          type="text"
          name="sport"
          placeholder="Sport"
          value={form.sport}
          onChange={handleChange}
          style={{ width: "100%", marginTop: "15px" }}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          style={{ width: "100%", marginTop: "15px" }}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          style={{ width: "100%", marginTop: "15px" }}
        />

        <button
          className="btn-match"
          style={{ marginTop: "25px", width: "100%" }}
          onClick={handleSubmit}
        >
          SAVE PROFILE
        </button>

      </div>

    </div>
  );
}

export default CreateProfile;