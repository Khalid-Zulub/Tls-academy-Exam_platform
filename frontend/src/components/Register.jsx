import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import ProfileAvatar from "./ProfileAvatar";
import {
  fileToProfileImage,
  PROFILE_IMAGE_ACCEPT,
} from "../utils/profileImage";
import "./Auth.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];

    e.target.value = "";

    if (!file) return;

    try {
      setProfileImage(await fileToProfileImage(file));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (
      !formData.name ||
      !formData.mobile ||
      !formData.email ||
      !formData.password
    ) {
      setError("All fields are required");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const result = await register(
        formData.name,
        formData.mobile,
        formData.email,
        formData.password,
        profileImage,
      );

      if (result.success) {
        if (result.isAdmin) {
          navigate("/manage-instances");
        } else {
          navigate("/exam-instances");
        }
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register for Exam</h2>

        <p className="subtitle">Telesom Academy - Full Stack Developer Exam</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Profile Image - Optional */}
          <div className="form-group profile-image-group">
            <label htmlFor="profileImage">Profile Image (Optional)</label>

            <div className="profile-image-picker">
              <ProfileAvatar
                name={formData.name}
                image={profileImage}
                size={72}
              />

              <div className="profile-image-actions">
                <input
                  id="profileImage"
                  type="file"
                  accept={PROFILE_IMAGE_ACCEPT}
                  onChange={handleImageChange}
                  className="visually-hidden"
                />

                <label htmlFor="profileImage" className="btn-image-upload">
                  {profileImage ? "Change photo" : "Upload photo"}
                </label>

                <small className="field-hint">
                  Optional · PNG, JPEG or WebP
                </small>
              </div>
            </div>
          </div>

          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Mobile Number */}
          <div className="form-group">
            <label>Mobile Number</label>

            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter your mobile number"
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
