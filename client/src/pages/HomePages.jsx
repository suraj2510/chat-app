import { useState } from "react";
import ChatBar from "../components/ChatBar";
import RightSideBar from "../components/RightSideBar";
import SideBar from "../components/SideBar";

const HomePages = () => {
  const [selectedUer, setSelectedUser] = useState(false);

  return (
    <div className="border w-full h-screen">
      <div
        className={`backdrop-blur-xl h-[100%] border rounded-2xl grid grid-cols-1 relative overflow-hidden ${
          selectedUer
            ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_1.5fr_1fr]  "
            : "grid-cols-2"
        }`}
      >
        <SideBar selectedUser={selectedUer} setSelectedUser={setSelectedUser} />
        <ChatBar selectedUser={selectedUer} setSelectedUser={setSelectedUser} />
        <RightSideBar selectedUser={selectedUer} setSelectedUser={setSelectedUser} />
      </div>
    </div>
  );
};

export default HomePages;
