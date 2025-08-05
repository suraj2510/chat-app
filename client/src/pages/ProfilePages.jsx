import React, { useState } from "react";
import { useUser, useClerk } from "@clerk/clerk-react";

const ProfilePages = () => {
  const { user } = useUser();
  const { clerk } = useClerk();

  const [fullName, setFullName] = useState(user.fullName || "");
  const [bio, setBio] = useState(user.publicMetadata.bio || "");
  const [photoUrl, setPhotoUrl] = useState(user.imageUrl);

  const handleUpdate = async () => {
    try {
      await user.update({
        fullName: fullName,
        publicMetadata: { bio },
      });
      alert("Profile updated!");
    } catch (error) {
      console.error("Update failed", error);
      alert("Failed to update profile");
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          await user.setProfileImage({ file });
          setPhotoUrl(user.imageUrl);
        } catch (error) {
          console.error("Image upload failed", error);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Your Profile</h2>

      {/* Profile Photo */}
      <div className="mb-4 text-center">
        <img
          src={user.imageUrl}
          alt="Profile"
          className="w-24 h-24 mx-auto rounded-full object-cover"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="mt-2"
        />
      </div>

      {/* Full Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium">Full Name</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500"
        />
      </div>

      {/* Bio */}
      <div className="mb-4">
        <label className="block text-sm font-medium">Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500"
        />
      </div>

      {/* Save Button */}
      <button
        onClick={handleUpdate}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
      >
        Save Changes
      </button>
    </div>
  );
};

export default ProfilePages;
