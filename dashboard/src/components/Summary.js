import React, { useState, useEffect } from "react";
import axios from "axios";
import { LineChart } from "./LineChart";
import { DoughnutChart } from "./DoughnoutChart";

const Summary = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const mobile = localStorage.getItem("dashboard_mobile");
    if (mobile) {
      axios.get(`http://localhost:3002/auth/profile/${mobile}`)
        .then((res) => setProfile(res.data))
        .catch(console.error);
    }
  }, []);
  const lineChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Equity Curve",
        data: [100000, 105000, 102000, 110000, 115000, 112000, 120000, 125000, 122000, 130000, 128000, 131430],
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.4,
      },
    ],
  };

  const doughnutData = {
    labels: ["IT", "Finance", "Energy", "Auto", "FMCG"],
    datasets: [
      {
        data: [40, 25, 15, 10, 10],
        backgroundColor: [
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(255, 99, 132, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(255, 99, 132, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
  return (
    <>
      <div className="username">
        <h6>Hi, {profile ? profile.firstName : "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>3.74k</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>{" "}
            </p>
            <p>
              Opening balance <span>3.74k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings (13)</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className="profit">
              1.55k <small>+5.20%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>31.43k</span>{" "}
            </p>
            <p>
              Investment <span>29.88k</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section" style={{ marginTop: "40px" }}>
        <h3>Portfolio Analytics</h3>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
          <div style={{ width: "60%" }}>
            <h5>Historical Equity Curve</h5>
            <LineChart data={lineChartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          </div>
          <div style={{ width: "35%" }}>
            <h5>Sector Allocation</h5>
            <DoughnutChart data={doughnutData} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Summary;
