import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";
import { Notifications, WbSunny, NightsStay } from "@mui/icons-material";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const [profile, setProfile] = useState(null);

  React.useEffect(() => {
    const mobile = localStorage.getItem("dashboard_mobile");
    if (mobile) {
      fetch(`http://localhost:3002/auth/profile/${mobile}`)
        .then((res) => res.json())
        .then((data) => setProfile(data))
        .catch(console.error);
    }
  }, []);

  const handleProfileClick = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("dashboard_mobile");
    window.location.reload();
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";
  const username = profile ? profile.firstName : "USER";
  const avatar = profile ? profile.firstName.substring(0, 2).toUpperCase() : "ZU";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(6)}
            >
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />

        {/* Notifications & Theme Toggle */}
        <div style={{ display: "flex", alignItems: "center", marginLeft: "15px", gap: "15px" }}>
          <div onClick={toggleTheme} style={{ cursor: "pointer", color: "var(--text-main)" }}>
            {isDarkMode ? <WbSunny fontSize="small" /> : <NightsStay fontSize="small" />}
          </div>
          
          <div style={{ position: "relative", cursor: "pointer", color: "var(--text-main)" }} onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}>
            <Notifications fontSize="small" />
            <span style={{ position: "absolute", top: "-2px", right: "-2px", width: "8px", height: "8px", backgroundColor: "red", borderRadius: "50%" }}></span>
            
            {isNotificationsOpen && (
              <div style={{
                position: "absolute", top: "150%", right: "-50px", backgroundColor: "var(--bg-main)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)", borderRadius: "4px", width: "300px", zIndex: 1000,
                border: "1px solid var(--border-light)", color: "var(--text-main)"
              }}>
                <div style={{ padding: "10px", borderBottom: "1px solid var(--border-light)", fontWeight: "bold" }}>Alerts & Notifications</div>
                <div style={{ padding: "15px 10px", fontSize: "12px", borderBottom: "1px solid var(--border-light)" }}>
                  <span style={{ color: "#4caf50", fontWeight: "bold" }}>Executed:</span> Buy order for INFY completed at ₹1,555.45
                </div>
                <div style={{ padding: "15px 10px", fontSize: "12px", borderBottom: "1px solid var(--border-light)" }}>
                  <span style={{ color: "#ff9800", fontWeight: "bold" }}>Alert:</span> RELIANCE has crossed your alert threshold of ₹2,100
                </div>
                <div style={{ padding: "15px 10px", fontSize: "12px" }}>
                  <span style={{ color: "#2196f3", fontWeight: "bold" }}>Funds:</span> ₹1,00,000 added to your account!
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="profile" onClick={handleProfileClick} style={{cursor: "pointer", position: "relative", color: "var(--text-main)"}}>
          <div className="avatar">{avatar}</div>
          <p className="username" style={{ color: "var(--text-main)" }}>{username}</p>
          
          {isProfileDropdownOpen && (
            <div style={{
              position: "absolute", top: "100%", right: 0, backgroundColor: "var(--bg-main)",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)", borderRadius: "4px", padding: "10px",
              minWidth: "150px", zIndex: 1000, textAlign: "left", color: "var(--text-main)",
              border: "1px solid var(--border-light)"
            }}>
              {profile && (
                <div style={{padding: "5px 10px", borderBottom: "1px solid var(--border-light)", marginBottom: "5px"}}>
                  <p style={{margin: 0, fontWeight: "bold"}}>{profile.firstName} {profile.lastName}</p>
                  <p style={{margin: 0, fontSize: "12px", color: "var(--text-muted)"}}>+91 {profile.mobile}</p>
                </div>
              )}
              <div onClick={handleLogout} style={{padding: "5px 10px", color: "red", cursor: "pointer"}}>
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
