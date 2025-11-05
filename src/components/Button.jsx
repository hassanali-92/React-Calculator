import { useContext } from "react";
import "../App.css";
import { calcuContext } from "../context/Calc";

const getStyleName = (btn) => {
  const className = {
    "=": "equals",
    x: "opt",
    "+": "opt",
    "-": "opt",
    "/": "opt",
  };
  return className[btn];
};

const Button = ({ value }) => {
  const { calc, setCalc, history, setHistory } = useContext(calcuContext);

  const commaClick = () => {
    setCalc({
      ...calc,
      num: !calc.num.toString().includes(".") ? calc.num + value : calc.num,
    });
  };

  const resetClick = () => {
    setCalc({ sign: "", num: 0, res: 0 });
  };

  const handlebtn = () => {
    const numberString = value.toString();
    let numberValue;
    if (numberString === "0" && calc.num === 0) {
      numberValue = "0";
    } else {
      numberValue = Number(calc.num + numberString);
    }
    setCalc({
      ...calc,
      num: numberValue,
    });
  };

  const SingClick = () => {
    setCalc({
      sign: value,
      res: !calc.res && calc.num ? calc.num : calc.res,
      num: 0,
    });
  };

  const equalClick = () => {
    if (calc.res && calc.num) {
      const math = (a, b, sign) => {
        const result = {
          "+": (a, b) => a + b,
          "-": (a, b) => a - b,
          x: (a, b) => a * b,
          "/": (a, b) => a / b,
        };
        return result[sign](a, b);
      };

      const result = math(calc.res, calc.num, calc.sign);

      // ✅ Add history entry
      setHistory([
        ...history,
        `${calc.res} ${calc.sign} ${calc.num} = ${result}`,
      ]);

      setCalc({
        res: result,
        sign: "",
        num: 0,
      });
    }
  };

  const percenClick = () => {
    setCalc({
      num: calc.num / 100,
      res: calc.num / 100,
      sign: "",
    });
  };

  const inverterClick = () => {
    setCalc({
      num: calc.num ? calc.num * -1 : 0,
      res: calc.res ? calc.res * -1 : 0,
      sign: "",
    });
  };

  function handleClick() {
    const results = {
      ".": commaClick,
      AC: resetClick,
      "+": SingClick,
      "-": SingClick,
      "/": SingClick,
      x: SingClick,
      "=": equalClick,
      "%": percenClick,
      "+-": inverterClick,
    };
    if (results[value]) {
      return results[value]();
    } else {
      return handlebtn();
    }
  }

  return (
    <button onClick={handleClick} className={`${getStyleName(value)} Button`}>
      {value}
    </button>
  );
};

export default Button;
