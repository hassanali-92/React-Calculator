import { useContext } from "react";
import { calcuContext } from "../context/Calc";
import "../App.css";

const History = ({ show, onClose }) => {
  const { history, setHistory } = useContext(calcuContext);

  // ✅ Clear all history
  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className={`history-panel ${show ? "show" : ""}`}>
      <div className="history-header">
        <h2>History</h2>
        <button className="close-btn" onClick={onClose}>✖</button>
      </div>

      {history.length > 0 && (
        <button className="clear-btn" onClick={clearHistory}>
          🗑 Clear History
        </button>
      )}

      <ul>
        {history.length === 0 ? (
          <p className="empty-history">No history yet</p>
        ) : (
          history.map((item, i) => <li key={i}>{item}</li>)
        )}
      </ul>
    </div>
  );
};

export default History;
