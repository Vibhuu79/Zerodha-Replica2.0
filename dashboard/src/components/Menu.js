import React, { useState } from "react";

import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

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
        <div className="profile" onClick={handleProfileClick} style={{cursor: "pointer", position: "relative"}}>
          <div className="avatar">{avatar}</div>
          <p className="username">{username}</p>
          
          {isProfileDropdownOpen && (
            <div style={{
              position: "absolute",
              top: "100%",
              right: 0,
              backgroundColor: "white",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              borderRadius: "4px",
              padding: "10px",
              minWidth: "150px",
              zIndex: 1000,
              textAlign: "left"
            }}>
              {profile && (
                <div style={{padding: "5px 10px", borderBottom: "1px solid #eee", marginBottom: "5px"}}>
                  <p style={{margin: 0, fontWeight: "bold"}}>{profile.firstName} {profile.lastName}</p>
                  <p style={{margin: 0, fontSize: "12px", color: "#666"}}>+91 {profile.mobile}</p>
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
