import React, { useState, useContext } from "react";

import axios from "axios";

import GeneralContext from "./GeneralContext";

import { Tooltip, Grow } from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const labels = watchlist.map((subArray) => subArray["name"]);

const WatchList = () => {
  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // export const data = {
  //   labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
  // datasets: [
  //   {
  //     label: "# of Votes",
  //     data: [12, 19, 3, 5, 2, 3],
  //     backgroundColor: [
  //       "rgba(255, 99, 132, 0.2)",
  //       "rgba(54, 162, 235, 0.2)",
  //       "rgba(255, 206, 86, 0.2)",
  //       "rgba(75, 192, 192, 0.2)",
  //       "rgba(153, 102, 255, 0.2)",
  //       "rgba(255, 159, 64, 0.2)",
  //     ],
  //     borderColor: [
  //       "rgba(255, 99, 132, 1)",
  //       "rgba(54, 162, 235, 1)",
  //       "rgba(255, 206, 86, 1)",
  //       "rgba(75, 192, 192, 1)",
  //       "rgba(153, 102, 255, 1)",
  //       "rgba(255, 159, 64, 1)",
  //     ],
  //     borderWidth: 1,
  //   },
  // ],
  // };

  const [activeTab, setActiveTab] = useState(1);

  // Group stocks for different tabs, with state for drag and drop
  const [lists, setLists] = useState({
    1: watchlist,
    2: watchlist.slice().reverse(),
    3: watchlist.slice(2, 6),
    4: watchlist.slice(1, 5),
    5: watchlist.slice(0, 3)
  });
  
  const currentList = lists[activeTab] || watchlist;

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("itemIndex", index);
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    const dragIndex = e.dataTransfer.getData("itemIndex");
    if (dragIndex === null || dragIndex === undefined) return;
    
    const newList = [...lists[activeTab]];
    const draggedItem = newList.splice(dragIndex, 1)[0];
    newList.splice(dropIndex, 0, draggedItem);
    setLists({ ...lists, [activeTab]: newList });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {currentList.length} / 50</span>
      </div>

      <div style={{ display: "flex", borderBottom: "1px solid #eee", marginBottom: "10px" }}>
        {[1, 2, 3, 4, 5].map((tab) => (
          <div 
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ 
              padding: "10px 15px", 
              cursor: "pointer", 
              borderBottom: activeTab === tab ? "2px solid #f65314" : "none",
              color: activeTab === tab ? "#f65314" : "#444",
              fontWeight: activeTab === tab ? "bold" : "normal"
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      <ul className="list">
        {currentList.map((stock, index) => {
          return (
            <div
              key={stock.name}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragOver={handleDragOver}
            >
              <WatchListItem stock={stock} />
            </div>
          );
        })}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(stock.price);
  const [flashColor, setFlashColor] = useState("");

  // Mock live price flashing
  React.useEffect(() => {
    const interval = setInterval(() => {
      // Randomly change price by -0.5% to +0.5%
      const change = (Math.random() - 0.5) * (currentPrice * 0.01);
      const newPrice = currentPrice + change;
      
      setFlashColor(change > 0 ? "rgba(0,255,0,0.1)" : "rgba(255,0,0,0.1)");
      setCurrentPrice(newPrice);

      setTimeout(() => setFlashColor(""), 500);
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(interval);
  }, [currentPrice]);

  const handleMouseEnter = (e) => setShowWatchlistActions(true);
  const handleMouseLeave = (e) => setShowWatchlistActions(false);

  return (
    <li 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave}
      style={{ backgroundColor: flashColor, transition: "background-color 0.3s" }}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="down" />
          )}
          <span className="price">{currentPrice.toFixed(2)}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);
  const [showDepth, setShowDepth] = useState(false);

  const handleBuyClick = () => generalContext.openBuyWindow(uid);

  return (
    <span className="actions" style={{ position: "relative" }}>
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow} onClick={handleBuyClick}>
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip title="Analytics (A)" placement="top" arrow TransitionComponent={Grow}>
          <button className="action" onClick={() => generalContext.openChart(uid)}>
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="Market Depth" placement="top" arrow TransitionComponent={Grow}>
          <button className="action" onClick={() => setShowDepth(!showDepth)}>
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
      
      {showDepth && (
        <div style={{
          position: "absolute", right: 0, top: "100%", zIndex: 10,
          backgroundColor: "#fff", border: "1px solid #e0e0e0", 
          borderRadius: "4px", padding: "10px", width: "250px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)", fontSize: "12px", color: "#444"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #eee", paddingBottom: "5px", marginBottom: "5px", fontWeight: "bold" }}>
            <span style={{ color: "blue" }}>BID</span>
            <span style={{ color: "red" }}>OFFER</span>
          </div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", margin: "3px 0" }}>
              <span style={{ color: "blue" }}>{Math.floor(Math.random() * 1000)} <small>@140.{i}5</small></span>
              <span style={{ color: "red" }}><small>141.{i}0@</small> {Math.floor(Math.random() * 1000)}</span>
            </div>
          ))}
        </div>
      )}
    </span>
  );
};
