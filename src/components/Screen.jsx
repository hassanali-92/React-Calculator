import { useContext } from "react";
import "../App.css";
import { calcuContext } from "../context/Calc";

const Screen = () => {
  const { calc } = useContext(calcuContext);

  return (
    <div className="screen">
      <h1>{calc.num ? calc.num : calc.res}</h1>
    </div>
  );
};

export default Screen;
