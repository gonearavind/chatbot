import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ChatDrawer from "./ChatDrawer";

export default function FloatingChatButton() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);

  const handleClick = () => {
    if (user) {
      setChatOpen(!chatOpen);
    } else {
      navigate("/login");
    }
  };

  return (
    <>
      <ChatDrawer open={chatOpen} onClose={() => setChatOpen(false)} />

      <button
        onClick={handleClick}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          chatOpen ? "bg-gray-600 hover:bg-gray-700" : "bg-maroon hover:bg-maroon-dark"
        }`}
        title={user ? "Chat with Sphoorthy Assistant" : "Login to chat"}
      >
        {chatOpen ? (
          <MessageCircle className="h-6 w-6 text-white" />
        ) : (
          <MessageCircle className="h-6 w-6 animate-bounce text-white [animation-duration:2s] [animation-iteration-count:3]" />
        )}
      </button>
    </>
  );
}
