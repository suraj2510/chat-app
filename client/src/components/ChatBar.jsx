import React, { useRef, useEffect } from "react";
import profile1 from "../assets/profile_martin.png";
import helpIcon from "../assets/help_icon.png";
import arrowIcon from "../assets/arrow_icon.png";
import galleryIcon from "../assets/gallery_icon.svg";
import sendButton from "../assets/send_button.svg";
import logo from "../assets/logo.png";
import { messagesDummyData } from "../assets/assets";
import {formatMessageTime} from "../utils/formatMessageTime"; // format like '15:53'

const ChatBar = ({ selectedUser, setSelectedUser }) => {
  const scrollEnd = useRef(null);

  useEffect(() => {
    scrollEnd.current?.scrollIntoView({ behavior: "smooth" });
  });

  if (!selectedUser) {
    return (
      <div className="flex flex-col justify-center items-center gap-2 text-gray-500 bg-white/10 max-md:hidden">
        <img src={logo} alt="logo" className="w-20" />
        <p className="text-lg font-medium text-white">Chat anywhere. Anytime.</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col relative backdrop-blur-lg bg-black/60">
      {/* Top Bar */}
      <div className="flex items-center gap-3 py-3 px-5 border-b border-stone-500">
        <img src={profile1} alt="profile" className="w-8 rounded-full" />
        <p className="text-white flex-1 text-lg flex items-center gap-2">
          martin maurya
          <span className="bg-green-500 rounded-full w-2 h-2 animate-pulse" />
        </p>
        <img
          onClick={() => setSelectedUser(null)}
          src={arrowIcon}
          alt="back"
          className="w-5 cursor-pointer max-md:hidden"
        />
        <img src={helpIcon} alt="help" className="w-5 max-md:hidden" />
      </div>

      {/* Chat Messages - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-5">
        {messagesDummyData.map((msg, index) => {
          const isUser = msg.senderId === "680f50e4f10f3cd28382ecf9";

          return (
            <div
              key={index}
              className={`flex ${isUser ? "justify-start" : "justify-end"} items-end gap-2`}
            >
              {/* Message bubble */}
              <div className="flex flex-col items-start">
                {msg.image ? (
                  <img
                    src={msg.image}
                    alt="chat media"
                    className="max-w-[220px] rounded-2xl overflow-hidden border border-gray-600"
                  />
                ) : (
                  <div
                    className={`px-4 py-2 text-sm font-light text-white max-w-[240px] break-words
                    ${isUser ? "bg-violet-500/30 rounded-br-none" : "bg-blue-500/30 rounded-bl-none"}
                    rounded-2xl shadow-md`}
                  >
                    {msg.text}
                  </div>
                )}
                <span className="text-xs text-gray-400 mt-1">{formatMessageTime(msg.createdAt)}</span>
              </div>

              {/* Avatar */}
              <img src={profile1} alt="avatar" className="w-7 h-7 rounded-full" />
            </div>
          );
        })}

        <div ref={scrollEnd} />
      </div>

      {/* Chat Input - Fixed Bottom */}
      <div className="sticky bottom-0 left-0 right-0 z-10 bg-black/70 backdrop-blur-md px-4 py-3">
        <div className="flex items-center gap-3 bg-white/10 rounded-2xl px-4 py-2">
          <input
            type="text"
            placeholder="Send a message"
            className="flex-1 bg-transparent outline-none border-none text-white placeholder-gray-400 text-sm p-2"
          />
          <input type="file" id="image" accept="image/*" hidden />
          <label htmlFor="image">
            <img src={galleryIcon} alt="gallery" className="w-5 h-5 cursor-pointer" />
          </label>
          <img src={sendButton} alt="send" className="w-6 h-6 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default ChatBar;
