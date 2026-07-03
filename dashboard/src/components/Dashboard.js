import React, { useContext } from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import GeneralContext, { GeneralContextProvider } from "./GeneralContext";
import TradingViewChart from "./TradingViewChart";

const DashboardContent = () => {
  const { activeChartSymbol, closeChart } = useContext(GeneralContext);

  return (
    <>
      <WatchList />
      <div className="content">
        {activeChartSymbol ? (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <h3 style={{ margin: 0 }}>Chart: {activeChartSymbol}</h3>
              <button 
                onClick={closeChart}
                style={{ padding: "5px 15px", background: "#f65314", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
              >
                Close Chart
              </button>
            </div>
            <TradingViewChart symbol={activeChartSymbol} />
          </div>
        ) : (
          <Routes>
            <Route exact path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
          </Routes>
        )}
      </div>
    </>
  );
};

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <DashboardContent />
      </GeneralContextProvider>
    </div>
  );
};

export default Dashboard;
