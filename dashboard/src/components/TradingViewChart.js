import React, { useContext } from 'react';
import { AdvancedRealTimeChart } from "react-ts-tradingview-widgets";
import { ThemeContext } from './ThemeContext';

const TradingViewChart = ({ symbol }) => {
  const { isDarkMode } = useContext(ThemeContext);
  // Map our simple symbol names to TradingView symbol names (e.g., INFY -> BSE:INFY or NSE:INFY)
  // We'll prefix with BSE: for realism if it doesn't already have a prefix
  const tvSymbol = symbol.includes(":") ? symbol : `BSE:${symbol}`;

  return (
    <div style={{ height: "600px", width: "100%", marginTop: "20px", borderRadius: "8px", overflow: "hidden" }}>
      <AdvancedRealTimeChart
        symbol={tvSymbol}
        theme={isDarkMode ? "dark" : "light"}
        width="100%"
        height="100%"
        allow_symbol_change={true}
        enable_publishing={false}
        hide_top_toolbar={false}
        hide_legend={false}
        save_image={false}
      />
    </div>
  );
};

export default TradingViewChart;
