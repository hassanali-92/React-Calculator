import { createContext, useState } from "react";

export const calcuContext = createContext();

const Calc = ({ children }) => {
  const [calc, setCalc] = useState({
    sign: "",
    num: 0,
    res: 0,
  });

  const [history, setHistory] = useState([]); // ✅ History added

  const providerValue = {
    calc,
    setCalc,
    history,
    setHistory,
  };

  return (
    <calcuContext.Provider value={providerValue}>
      {children}
    </calcuContext.Provider>
  );
};

export default Calc;
