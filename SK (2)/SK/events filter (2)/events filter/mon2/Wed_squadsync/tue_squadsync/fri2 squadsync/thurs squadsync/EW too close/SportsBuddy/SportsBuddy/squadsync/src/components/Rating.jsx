import { useState } from "react";
import API from "../api/api";
import { showSuccessToast } from "../utils/toastNotification";

function Rating({ username }) {

  const [rating, setRating] = useState(0);

  const submitRating = async () => {

    await API.post("social/rate/", {
      player: username,
      rating: rating
    });

    showSuccessToast("Rating submitted");
  };

  return (

    <div>

      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <button onClick={submitRating}>
        Rate Player
      </button>

    </div>

  );
}

export default Rating;