import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles.css";
import Header from "../components/Header";
import { showErrorToast, showInfoToast, showSuccessToast } from "../utils/toastNotification";
import React from "react";

function Connect() {
  const navigate = useNavigate();
  const { username } = useParams();

  const currentUser = localStorage.getItem("user");

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [blockStatus, setBlockStatus] = useState({ blockedByMe: false, blockedByThem: false });
  const [confirmMdl, setConfirmMdl] = useState({ isOpen: false, action: null });

  // 🔹 Load messages repeatedly
  useEffect(() => {

    fetchMessages();
    fetchBlockStatus();

    const interval = setInterval(() => {
      fetchMessages();
      fetchBlockStatus();
    }, 2000);

    return () => clearInterval(interval);

  }, [username]);

  const fetchBlockStatus = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/check-block-status/${currentUser}/${username}/`);
      if (res.data.success) {
        setBlockStatus({
          blockedByMe: res.data.blockedByMe,
          blockedByThem: res.data.blockedByThem
        });
      }
    } catch (error) {
      console.error("Failed to load block status", error);
    }
  };

  const initiateBlockAction = () => {
    setConfirmMdl({ isOpen: true, action: blockStatus.blockedByMe ? 'unblock' : 'block' });
  };

  const executeConfirmAction = async () => {
    setConfirmMdl({ isOpen: false, action: null });
    try {
      if (blockStatus.blockedByMe) {
        // Unblock
        await axios.post("http://127.0.0.1:8000/api/unblock-user/", {
          blocker: currentUser,
          blocked: username
        });
        showSuccessToast(`You unblocked ${username}`);
      } else {
        // Block
        await axios.post("http://127.0.0.1:8000/api/block-user/", {
          blocker: currentUser,
          blocked: username
        });
        showInfoToast(`You blocked ${username}`);
      }
      fetchBlockStatus();
    } catch (error) {
      console.error("Failed to block/unblock user", error);
      showErrorToast("Action failed");
    }
  };


  const fetchMessages = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/chat-history/${currentUser}/${username}/`
      );

      setMessages(res.data);

    } catch (error) {

      console.error("Failed to load messages", error);

    }

  };


  const sendMessage = async () => {

    if (!text.trim()) return;

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/send-message/",
        {
          sender: currentUser,
          receiver: username,
          message: text
        }
      );

      setText("");

      fetchMessages();

    } catch (error) {

      console.error("Message send failed", error);

    }

  };


  const handleTyping = (value) => {

    setText(value);

  };


  return (

    <div className="chat-page">
      <Header />
      <div className="chat-card">

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
          <h2 style={{ margin: 0 }}>Chat with {username}</h2>
          <button 
            onClick={initiateBlockAction} 
            className=""
            style={{ 
              backgroundColor: "transparent",
              border: blockStatus.blockedByMe ? "1px solid #4CAF50" : "1px solid #ff4d4d",
              color: blockStatus.blockedByMe ? "#4CAF50" : "#ff4d4d",
              padding: "6px 18px", 
              fontSize: "14px", 
              fontWeight: "600",
              borderRadius: "20px",
              cursor: "pointer",
              margin: 0 
            }}
          >
            {blockStatus.blockedByMe ? "Unblock" : "Block User"}
          </button>
        </div>

        {typing && (
          <p className="typing-indicator">
            {username} is typing...
          </p>
        )}

        <div className="chat-box">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={
                msg.sender === currentUser
                  ? "bubble my-bubble"
                  : "bubble their-bubble"
              }
            >

              <div className="message-row">

                {msg.profile_image && (
                  <img
                    src={`http://127.0.0.1:8000${msg.profile_image}`}
                    className="chat-avatar"
                    alt="avatar"
                  />
                )}

                <div>

                  <p>{msg.message}</p>

                  <span>

                    {msg.time}

                    {msg.sender === currentUser &&
                      (msg.seen ? " ✔✔" : " ✔")
                    }

                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

        {(blockStatus.blockedByMe || blockStatus.blockedByThem) ? (
          <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(255, 77, 77, 0.05)", 
            border: "1px solid rgba(255, 77, 77, 0.2)",
            color: "#ccc", 
            borderRadius: "10px", 
            marginTop: "15px",
            padding: "20px"
          }}>
            <h4 style={{ color: "#ff4d4d", margin: "0 0 10px 0" }}>You cannot reply to this conversation.</h4>
            {blockStatus.blockedByMe ? (
              <>
                <p style={{ margin: "0 0 15px 0", fontSize: "14px" }}>
                  You have blocked this user. Unblock them to resume messaging.
                </p>
                <button 
                  onClick={() => executeConfirmAction()} 
                  style={{ 
                    backgroundColor: "#4CAF50", 
                    color: "white", 
                    padding: "8px 20px", 
                    border: "none", 
                    borderRadius: "20px", 
                    fontWeight: "bold", 
                    cursor: "pointer",
                    fontSize: "14px"
                  }}
                >
                  Unblock User
                </button>
              </>
            ) : (
              <p style={{ margin: "0", fontSize: "14px" }}>This user has blocked you.</p>
            )}
          </div>
        ) : (
          <div className="chat-input-area">

            <input
              type="text"
              value={text}
              placeholder="Type message..."
              onChange={(e) => handleTyping(e.target.value)}
            />

            <button onClick={sendMessage}>
              Send
            </button>
                <button
        className="home-btn-connect"
        onClick={() => navigate("/find-buddy")}
      >
        Back
      </button>

          </div>
        )}

      </div>

      {/* CUSTOM CONFIRMATION MODAL */}
      {confirmMdl.isOpen && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%", 
          backgroundColor: "rgba(0,0,0,0.7)", display: "flex", 
          justifyContent: "center", alignItems: "center", zIndex: 1000,
          backdropFilter: "blur(4px)"
        }}>
          <div style={{
            backgroundColor: "#2a1b38", padding: "30px", borderRadius: "15px", 
            textAlign: "center", color: "white", minWidth: "320px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.6)", border: "1px solid #4a3b58"
          }}>
            <h3 style={{ marginTop: 0, marginBottom: "15px", fontSize: "22px" }}>
              {confirmMdl.action === 'block' ? 'Block User' : 'Unblock User'}
            </h3>
            <p style={{ marginBottom: "30px", color: "#ccc", fontSize: "15px" }}>
              Are you sure you want to {confirmMdl.action} <strong style={{color:"white"}}>{username}</strong>?
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "15px" }}>
              <button 
                onClick={() => setConfirmMdl({ isOpen: false, action: null })}
                style={{
                  flex: 1, padding: "12px", backgroundColor: "transparent", 
                  border: "1px solid #6c5b7b", color: "#ccc", borderRadius: "10px", 
                  cursor: "pointer", fontWeight: "bold", transition: "0.2s"
                }}
              >
                Cancel
              </button>
              <button 
                onClick={executeConfirmAction}
                style={{
                  flex: 1, padding: "12px", 
                  backgroundColor: confirmMdl.action === 'block' ? "#ff4d4d" : "#4CAF50", 
                  border: "none", color: "white", borderRadius: "10px", 
                  cursor: "pointer", fontWeight: "bold", transition: "0.2s"
                }}
              >
                {confirmMdl.action === 'block' ? 'Block' : 'Unblock'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>

  );

}

export default Connect;