import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Orders");

  const tabs = ["Orders", "GTT", "Baskets", "SIP", "Alerts", "IPO", "Auctions"];

  useEffect(() => {
    const mobile = localStorage.getItem("dashboard_mobile");
    if (mobile) {
      axios.get(`http://localhost:3002/allOrders/${mobile}`)
        .then((res) => {
          setOrders(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) return <div className="orders"><p>Loading...</p></div>;

  return (
    <div className="orders" style={{ padding: "0 20px" }}>
      <div style={{ display: "flex", borderBottom: "1px solid var(--border-light)", marginBottom: "20px", marginTop: "10px" }}>
        {tabs.map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
              color: activeTab === tab ? "#f65314" : "var(--text-main)",
              borderBottom: activeTab === tab ? "2px solid #f65314" : "none",
              fontWeight: activeTab === tab ? "500" : "400",
              fontSize: "14px",
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {activeTab === "Orders" ? (
        orders.length === 0 ? (
          <div className="no-orders" style={{ height: "60vh" }}>
            <p>You haven't placed any orders today</p>
            <Link to={"/"} className="btn btn-blue">
              Get started
            </Link>
          </div>
        ) : (
          <>
            <h3 className="title">Orders ({orders.length})</h3>
            <div className="order-table">
              <table>
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Instrument</th>
                    <th>Type</th>
                    <th>Qty.</th>
                    <th>Price</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index}>
                      <td>{new Date(order.date).toLocaleTimeString()}</td>
                      <td>{order.name}</td>
                      <td style={{ color: order.mode === "BUY" ? "#4184f3" : "#ff5722", fontWeight: "bold" }}>
                        {order.mode}
                      </td>
                      <td>{order.qty}</td>
                      <td>{order.price.toFixed(2)}</td>
                      <td><span style={{ backgroundColor: "#e8f5e9", color: "#4caf50", padding: "2px 6px", borderRadius: "4px", fontSize: "10px", fontWeight: "bold" }}>EXECUTED</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )
      ) : (
        <div className="no-orders" style={{ height: "60vh" }}>
          <p>You haven't created any {activeTab} yet</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
