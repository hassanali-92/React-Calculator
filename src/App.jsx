import { useState } from "react";
import Screen from "./components/Screen";
import Wrapper from "./components/Wrapper";
import "../src/App.css";
import ButtonBox from "./components/ButtonBox";
import Button from "./components/Button";
import Calc from "./context/Calc";
import History from "./components/History";

function App() {
  const btnValues = [
    ["AC", "+-", "%", "/"],
    [7, 8, 9, "x"],
    [4, 5, 6, "-"],
    [1, 2, 3, "+"],
    [0, ".", "="],
  ];

  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="app">
      <Calc>
        <button
          className="history-icon"
          onClick={() => setShowHistory(!showHistory)}
        >
          📜
        </button>

        <Wrapper>
          <Screen />
          <ButtonBox>
            {btnValues.flat().map((btn, i) => (
              <Button value={btn} key={i} />
            ))}
          </ButtonBox>
        </Wrapper>

        <History show={showHistory} onClose={() => setShowHistory(false)} />
      </Calc>
    </div>
  );
}

export default App;
