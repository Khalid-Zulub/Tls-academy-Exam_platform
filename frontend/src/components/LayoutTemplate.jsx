import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SidebarMenu from "./SidebarMenu";
import ProfileAvatar from "./ProfileAvatar";
import {
  fileToProfileImage,
  PROFILE_IMAGE_ACCEPT,
} from "../utils/profileImage";
import "./LayoutTemplate.css";

const LayoutTemplate = () => {
  const { user, logout, updateProfileImage } = useAuth();
  const [photoError, setPhotoError] = useState("");
  const [savingPhoto, setSavingPhoto] = useState(false);

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow picking the same file again
    if (!file) return;
    setPhotoError("");
    setSavingPhoto(true);
    try {
      const result = await updateProfileImage(await fileToProfileImage(file));
      if (!result.success) setPhotoError(result.message);
    } catch (err) {
      setPhotoError(err.message);
    } finally {
      setSavingPhoto(false);
    }
  };

  return (
    <div className="layout-container">
      {/* Top Header */}
      <header className="layout-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="header-title">📝 Exam Platform</h1>
            <span className="header-subtitle">Telesom Academy</span>
          </div>
          <div className="header-right">
            {photoError && (
              <span className="photo-error" role="alert">
                {photoError}
              </span>
            )}
            <div className="header-user">
              <input
                id="headerProfileImage"
                type="file"
                accept={PROFILE_IMAGE_ACCEPT}
                onChange={handlePhotoChange}
                className="header-photo-input"
                disabled={savingPhoto}
              />
              <label
                htmlFor="headerProfileImage"
                className={`header-avatar${savingPhoto ? " saving" : ""}`}
                title="Change profile photo"
              >
                <ProfileAvatar
                  name={user?.name}
                  image={user?.profileImage}
                  size={36}
                />
                <span className="header-avatar-hint" aria-hidden="true">
                  ✎
                </span>
                <span className="header-photo-input">Change profile photo</span>
              </label>
              <span className="user-name">{user?.name}</span>
            </div>
            <button className="btn-header-logout" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="layout-body">
        {/* Left Sidebar Menu */}
        <aside className="layout-sidebar">
          <SidebarMenu />
        </aside>

        {/* Main Content */}
        <main className="layout-main">
          <Outlet />
        </main>
      </div>

      {/* Bottom Footer */}
      <footer className="layout-footer">
        <p>&copy; 2026 Telesom Academy - Full Stack Developer Exam Platform</p>
      </footer>
    </div>
  );
};

export default LayoutTemplate;
