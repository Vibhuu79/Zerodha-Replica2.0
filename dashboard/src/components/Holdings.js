import React, { useState, useEffect } from "react";
import axios, { all } from "axios";
import { VerticalGraph } from "./VerticalGraph";

// import { holdings } from "../data/data";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [viewMode, setViewMode] = useState("table"); // 'table' or 'heatmap'

  useEffect(() => {
    axios.get("http://localhost:3002/allHoldings").then((res) => {
      // console.log(res.data);
      setAllHoldings(res.data);
    });
  }, []);

  // const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
  const labels = allHoldings.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // export const data = {
  //   labels,
  //   datasets: [
  // {
  //   label: 'Dataset 1',
  //   data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
  //   backgroundColor: 'rgba(255, 99, 132, 0.5)',
  // },
  //     {
  //       label: 'Dataset 2',
  //       data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
  //       backgroundColor: 'rgba(53, 162, 235, 0.5)',
  //     },
  //   ],
  // };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
        <h3 className="title" style={{ margin: 0 }}>Holdings ({allHoldings.length})</h3>
        <div>
          <button 
            onClick={() => setViewMode("table")} 
            style={{ padding: "5px 15px", marginRight: "10px", background: viewMode === "table" ? "#387ed1" : "#f1f1f1", color: viewMode === "table" ? "#fff" : "#444", border: "1px solid #ddd", borderRadius: "4px", cursor: "pointer" }}
          >
            Table View
          </button>
          <button 
            onClick={() => setViewMode("heatmap")}
            style={{ padding: "5px 15px", background: viewMode === "heatmap" ? "#387ed1" : "#f1f1f1", color: viewMode === "heatmap" ? "#fff" : "#444", border: "1px solid #ddd", borderRadius: "4px", cursor: "pointer" }}
          >
            P&L Heatmap
          </button>
        </div>
      </div>

      {viewMode === "table" ? (
        <div className="order-table">
          <table>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>

            {allHoldings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const isProfit = curValue - stock.avg * stock.qty >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>
                    {(curValue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </table>
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", padding: "20px", background: "#f9f9f9", borderRadius: "8px", border: "1px solid #eee" }}>
          {allHoldings.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const pl = curValue - stock.avg * stock.qty;
            const isProfit = pl >= 0;
            // The larger the investment, the larger the box (min 80px, max 200px roughly mapped)
            const boxSize = Math.max(80, Math.min(200, (curValue / 50000) * 150 + 80));
            
            // Generate color based on profit/loss intensity
            const plPercent = ((pl / (stock.avg * stock.qty)) * 100);
            const intensity = Math.min(100, Math.abs(plPercent) * 5); // caps at 20% PL = max color
            const color = isProfit 
              ? `rgba(0, ${150 + intensity}, 0, 0.8)` 
              : `rgba(${150 + intensity}, 0, 0, 0.8)`;

            return (
              <div 
                key={index} 
                style={{
                  width: `${boxSize}px`, 
                  height: `${boxSize}px`, 
                  backgroundColor: color, 
                  color: "#fff",
                  display: "flex", 
                  flexDirection: "column",
                  justifyContent: "center", 
                  alignItems: "center",
                  borderRadius: "4px",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                  padding: "10px",
                  textAlign: "center"
                }}
              >
                <h4 style={{ margin: 0, fontSize: boxSize > 120 ? "16px" : "12px" }}>{stock.name}</h4>
                <p style={{ margin: "5px 0 0 0", fontSize: boxSize > 120 ? "14px" : "10px", fontWeight: "bold" }}>
                  {isProfit ? "+" : ""}{pl.toFixed(2)}
                </p>
                <p style={{ margin: 0, fontSize: boxSize > 120 ? "12px" : "9px", opacity: 0.8 }}>
                  {isProfit ? "+" : ""}{plPercent.toFixed(2)}%
                </p>
              </div>
            );
          })}
        </div>
      )}

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
