import API from "../api/api";
import { showSuccessToast } from "../utils/toastNotification";

function FollowButton({ username }) {

  const followUser = async () => {

    await API.post("social/follow/", {
      username: username
    });

    showSuccessToast("Followed!");
  };

  return (
    <button onClick={followUser}>
      Add Buddy
    </button>
  );
}

export default FollowButton;