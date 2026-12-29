import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import "./AdminProfile.css";

const AdminProfile = () => {
  const { serverUrl } = useContext(AuthDataContext);

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ------------------- FETCH ADMIN PROFILE -------------------
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/dashboard/profile`, {
          withCredentials: true,
        });

        if (res.data.success) {
          setAdmin(res.data.admin);
          setFormData({
            name: res.data.admin.name || "",
            email: res.data.admin.email || "",
            phone: res.data.admin.phone || "",
          });
        }

      } catch (err) {
        console.error("Fetch profile error:", err);
        alert("Failed to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [serverUrl]);

  // ------------------- UPDATE PROFILE -------------------
  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      if (profilePicFile) data.append("profilePic", profilePicFile);

      const res = await axios.put(`${serverUrl}/api/dashboard/profile`, data, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setAdmin(res.data.admin);
        setEditMode(false);
        setProfilePicFile(null);
        alert("Profile updated successfully!");
      }

    } catch (err) {
      console.error("Update profile error:", err);
      alert("Failed to update profile. Please try again.");
    }
  };

  // ------------------- CHANGE PASSWORD -------------------
  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return alert("New password and confirm password do not match!");
    }

    try {
      const res = await axios.put(`${serverUrl}/api/dashboard/password`, passwordData, {
        withCredentials: true,
      });

      if (res.data.success) {
        alert(res.data.message);
        setPasswordData({ oldPassword: "", newPassword: "", confirmPassword: "" });
      }

    } catch (err) {
      console.error("Change password error:", err);
      alert(err?.response?.data?.message || "Failed to change password.");
    }
  };

  // ------------------- RENDER LOADING -------------------
  if (loading) {
    return (
      <div className="admin-profile-container">
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="admin-profile-container">
        <p>Admin profile not found.</p>
      </div>
    );
  }

  // ------------------- JSX -------------------
  return (
    <div className="admin-profile-container">
      <h2>Admin Profile</h2>

      <div className="profile-card">
        {/* PROFILE IMAGE */}
        <div className="profile-image">
          <img
            src={
              profilePicFile
                ? URL.createObjectURL(profilePicFile)
                : admin.profilePic || "/default-avatar.png"
            }
            alt="Profile"
          />
        </div>

        {/* PROFILE INFO */}
        <div className="profile-info">
          <h3>Profile Info</h3>

          {!editMode ? (
            <>
              <p><strong>Name:</strong> {admin.name}</p>
              <p><strong>Email:</strong> {admin.email}</p>
              <p><strong>Phone:</strong> {admin.phone || "N/A"}</p>
              <button onClick={() => setEditMode(true)}>Edit Profile</button>
            </>
          ) : (
            <form onSubmit={handleProfileUpdate} className="edit-form">
              <input
                type="text"
                value={formData.name}
                placeholder="Name"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <input
                type="email"
                value={formData.email}
                placeholder="Email"
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <input
                type="text"
                value={formData.phone}
                placeholder="Phone"
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProfilePicFile(e.target.files[0])}
              />
              <div className="edit-form-buttons">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setEditMode(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>

        {/* PASSWORD SECTION */}
        <div className="password-section">
          <h3>Change Password</h3>
          <form onSubmit={handleChangePassword} className="password-form">
            <input
              type="password"
              placeholder="Old Password"
              value={passwordData.oldPassword}
              required
              onChange={(e) =>
                setPasswordData({ ...passwordData, oldPassword: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="New Password"
              value={passwordData.newPassword}
              required
              onChange={(e) =>
                setPasswordData({ ...passwordData, newPassword: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={passwordData.confirmPassword}
              required
              onChange={(e) =>
                setPasswordData({ ...passwordData, confirmPassword: e.target.value })
              }
            />
            <button type="submit">Update Password</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;