import logo from "../assets/logo.png";
import mainmenu from "../assets/menu.png";
import searchIcon from "../assets/searchIcon.png";
import { useNavigate } from "react-router-dom";
import { userDummyData } from "../assets/assets.js";

const SideBar = ({ selectedUser, setSelectedUser }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`bg-[#3d467a] h-full rounded-r-xl  text-white ${
        selectedUser ? "max-md:hidden" : " "
      }`}
    >
      <div className="p-5">
        <div className="flex justify-between items-center">
          <img src={logo} alt="logo" className="max-w-10" />
          <div className="py-2 relative group">
            <img src={mainmenu} alt="menu" className="max-h-9 cursor-pointer" />
            <div className="absolute top-full p-5 z-20 w-32 right-0 rounded-md bg-[#282142] border border-grey-600 text-grey-100 hidden group-hover:block ">
              <p
                onClick={() => navigate("/profile")}
                className="cursor-pointer text-sm"
              >
                Edit profile
              </p>
              <hr className="my-2 border-t border-grey-500" />
              <p className="cursor-pointer text-sm">logout</p>
            </div>
          </div>
        </div>
        <div className="flex bg-[#282142] rounded-xl items-center gap-2 px-3 py-2 mt-5">
          <img src={searchIcon} alt="searchIcon" />
          <input
            className="bg-transparent border-none outline-none text-white text-xs placeholder-[#c8c8c8] flex-1"
            type="text"
            placeholder="search User..."
          />
        </div>
      </div>

      {/* //profile chat */}
      <div className="flex flex-col ">
        {userDummyData.map((user, index) => (
          <div
          onClick={()=>{setSelectedUser(user)}}
          key={index}
            className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm ${
              selectedUser?._id === user._id && "bg-[#212842]"
            }`}
          >
            <img
              className="w-[35px] aspect-[1/1] rounded-full"
              src={user?.profilePic}
              alt=""
            />
            <div className="flex flex-col leading-5">
              <p>{user?.fullName}</p>
              {index < 3 ? (
                <span className="text-green-400 text-xs">online</span>
              ) : (
                <span className="text-grey-400 text-xs">offline</span>
              )}
              {index > 2 && (
                <p className="absolute top-4 right-4 h-5 w-5 flex justify-center items-center rounded-full bg-violet-500/50">
                  {index}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
