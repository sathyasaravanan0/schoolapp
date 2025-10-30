import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../assets/logo.png";

import bg1 from "../assets/bg1.png";
import bg2 from "../assets/bg2.png";
import bg3 from "../assets/bg3.png";
import bg4 from "../assets/bg4.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [loginType, setLoginType] = useState("");
  const [role, setRole] = useState("");
  const [subRole, setSubRole] = useState("");
  const [bgIndex, setBgIndex] = useState(0);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);

  const navigate = useNavigate();
  const backgrounds = [bg1, bg2, bg3, bg4];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((p) => (p + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [backgrounds.length]);

  const handleRoleChange = (e) => {
    const v = e.target.value;
    setRole(v);
    setSubRole("");
    if (v === "Staff") setShowStaffModal(true);
    if (v === "Admin") setShowAdminModal(true);
  };

  const confirmSubRole = (val) => {
    setSubRole(val);
    setShowStaffModal(false);
    setShowAdminModal(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!loginType) {
      alert("Please select Student Login or Other Login");
      return;
    }

    if (loginType === "Student") {
      if (
        rollNo === "1001" &&
        email === "student@school.com" &&
        pw === "student123"
      ) {
        alert("Student logged in");
        navigate("/student", { state: { rollNo, email } });
      } else {
        alert("Invalid student credentials");
      }
      return;
    }

    if (loginType === "Other") {
      if (!role) {
        alert("Please select Staff / Admin / Driver");
        return;
      }

      if (role === "Staff") {
        if (!subRole) {
          alert("Please pick Curricular or Extra Curricular Staff!");
          return;
        }
        if (email === "staff@school.com" && pw === "staff123") {
          navigate("/Curricularstaff");
        } else {
          alert("Invalid staff credentials");
        }
        return;
      }

      if (role === "Admin") {
        if (!subRole) {
          alert("Please pick Admin type!");
          return;
        }
        if (email === "admin@school.com" && pw === "admin123") {
          navigate("/admin", { state: { subRole } });
        } else {
          alert("Invalid admin credentials");
        }
        return;
      }

      if (role === "Driver") {
        if (email === "driver@school.com" && pw === "driver123") {
          navigate("/driver");
        } else {
          alert("Invalid driver credentials");
        }
        return;
      }
    }
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${backgrounds[bgIndex]})` }}
    >
      <div className="overlay" />
      <div className="header-section">
        <div className="logo-circle">
          <img src={logo} alt="logo" />
        </div>
        <h2>Welcome to NimblixPep</h2>
        <p>please enter your email address to continue</p>
      </div>

      <div className="login-box">
        <form onSubmit={handleSubmit}>
          <h3>Login</h3>
          <p className="login-subtext">
            Enter your email address to access your account
          </p>

          {/* 🔽 Radio buttons placed AFTER title, BEFORE email */}
          <div className="radio-group">
            <div className="login-type-row">
              <label className="login-type-option">
                <input
                  type="radio"
                  name="loginType"
                  value="Student"
                  checked={loginType === "Student"}
                  onChange={(e) => setLoginType(e.target.value)}
                />
                <span>Student Login</span>
              </label>

              <label className="login-type-option">
                <input
                  type="radio"
                  name="loginType"
                  value="Other"
                  checked={loginType === "Other"}
                  onChange={(e) => setLoginType(e.target.value)}
                />
                <span>Other Login</span>
              </label>
            </div>

            {loginType === "Other" && (
              <div className="role-row fade-in">
                <label className="role-option">
                  <input
                    type="radio"
                    name="role"
                    value="Staff"
                    checked={role === "Staff"}
                    onChange={handleRoleChange}
                  />
                  <span>
                    Staff
                    {subRole && role === "Staff" && (
                      <span className="subrole-chip">({subRole})</span>
                    )}
                  </span>
                </label>

                <label className="role-option">
                  <input
                    type="radio"
                    name="role"
                    value="Admin"
                    checked={role === "Admin"}
                    onChange={handleRoleChange}
                  />
                  <span>
                    Admin
                    {subRole && role === "Admin" && (
                      <span className="subrole-chip">({subRole})</span>
                    )}
                  </span>
                </label>

                <label className="role-option">
                  <input
                    type="radio"
                    name="role"
                    value="Driver"
                    checked={role === "Driver"}
                    onChange={handleRoleChange}
                  />
                  <span>Driver</span>
                </label>
              </div>
            )}
          </div>

          {/* Roll Number visible only if Student Login */}
          {loginType === "Student" && (
            <div className="fade-in">
              <label>Roll Number</label>
              <input
                type="text"
                placeholder="Enter Roll Number"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                required
              />
            </div>
          )}

          <label>Email Address</label>
          <input
            type="email"
            placeholder="you@nimblixschool.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="********"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            required
          />

          <button type="submit" className="signin-btn">
            Login
          </button>
        </form>

        <div className="forgot-container">
          <button onClick={() => navigate("/forgot")} className="forgot-link">
            Forgot Password?
          </button>
        </div>

        <div className="signup-redirect">
          <p>
            Don’t have an account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="signup-link"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>

      {/* Staff Modal */}
      {showStaffModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowStaffModal(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h4 className="modal-title">Select Staff Category</h4>
            <div className="modal-actions">
              <button
                className="modal-btn"
                onClick={() => confirmSubRole("Curricular Staff")}
              >
                Curricular Staff
              </button>
              <button
                className="modal-btn"
                onClick={() => confirmSubRole("Extra Curricular Staff")}
              >
                Extra Curricular Staff
              </button>
            </div>
            <button
              className="modal-close"
              onClick={() => setShowStaffModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Admin Modal */}
      {showAdminModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowAdminModal(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h4 className="modal-title">Select Admin Type</h4>
            <div className="modal-actions">
              {[
                "Administrator",
                "Principal",
                "HOD",
                "Secondary Admin",
                "Primary Admin",
                "Transport Instructor",
              ].map((type) => (
                <button
                  key={type}
                  className="modal-btn"
                  onClick={() => confirmSubRole(type)}
                >
                  {type}
                </button>
              ))}
            </div>
            <button
              className="modal-close"
              onClick={() => setShowAdminModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
