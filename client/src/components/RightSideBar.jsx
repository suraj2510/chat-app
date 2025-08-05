import React from "react";
import assets, { imagesDummyData } from "../assets/assets";
const RightSideBar = ({ selectedUser }) => {
  return (
    selectedUser && (
      <div
        className={`bg-[#8185B2]/10 text-white w-full relative overflow-y-scroll ${
          selectedUser ? "max-md:hidden" : ""
        }`}
      >
        <div className="flex flex-col items-center mx-auto pt-16 gap-2 text-sm font-light">
          <img
            src={selectedUser?.profilePic || assets.avatarIcon}
            className="rounded-full w-24 aspect-[1/1]"
          />
          <h1 className="px-10 mx-auto text-md font-medium flex items-center gap-2">
            <p className="w-2 h-2 bg-green-400 rounded-full"></p>
            {selectedUser.fullName}
          </h1>
          <p className="px-10 mx-auto">{selectedUser.bio}</p>
        </div>

        {/* media */}
        <hr className="bg-[#b6a5a5] my-4" />
        <div className="px-5 text-sm">
          <p>media</p>
          <div className="mt-2 max-h-[200px] grid grid-cols-4 gap-4 opacity-80">
            {imagesDummyData.map((url, index) => (
              <div
                key={index}
                onClick={() => window.open(url)}
                className="cursor-pointer rounded"
              >
                <img src={url} className="h-full rounded-md" />
              </div>
            ))}
          </div>
        </div>

        {/* logout button */}

        <button className="absolute bottom-5 cursor-pointer left-1/2 transform -translate-x-1/2 py-2 px-20 rounded-full bg-[#2c65bb]">
          Logout
        </button>
      </div>
    )
  );
};

export default RightSideBar;
