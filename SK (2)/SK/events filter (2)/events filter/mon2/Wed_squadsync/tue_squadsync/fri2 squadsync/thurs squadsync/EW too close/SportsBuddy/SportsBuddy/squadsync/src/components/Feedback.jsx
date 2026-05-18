import { useState } from "react";
import API from "../api/api";
import { showSuccessToast } from "../utils/toastNotification";

function Feedback({ username }) {

  const [message, setMessage] = useState("");

  const sendFeedback = async () => {

    await API.post("social/feedback/", {
      receiver: username,
      message: message
    });

    showSuccessToast("Feedback sent");
  };

  return (

    <div>

      <textarea
        placeholder="Write feedback..."
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendFeedback}>
        Submit
      </button>

    </div>
  );
}

export default Feedback;