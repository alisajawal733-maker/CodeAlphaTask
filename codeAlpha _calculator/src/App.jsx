import { useState } from "react";
import "./Calculator.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearAll = () => setInput("");
  const clearLast = () => setInput(input.slice(0, -1));

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calc-container">
      <div className="display">{input || 0}</div>

      <div className="buttons">
        <button className="btn operator">%</button>
        <button className="btn operator" onClick={clearLast}>CE</button>
        <button className="btn operator" onClick={clearAll}>C</button>
        <button className="btn operator" onClick={clearLast}>⌫</button>

        <button className="btn operator">⅟x</button>
        <button className="btn operator">x²</button>
        <button className="btn operator">²√x</button>
        <button className="btn operator" onClick={() => handleClick("/")}>÷</button>

        <button className="btn" onClick={() => handleClick("7")}>7</button>
        <button className="btn" onClick={() => handleClick("8")}>8</button>
        <button className="btn" onClick={() => handleClick("9")}>9</button>
        <button className="btn operator" onClick={() => handleClick("*")}>×</button>

        <button className="btn" onClick={() => handleClick("4")}>4</button>
        <button className="btn" onClick={() => handleClick("5")}>5</button>
        <button className="btn" onClick={() => handleClick("6")}>6</button>
        <button className="btn operator" onClick={() => handleClick("-")}>−</button>

        <button className="btn" onClick={() => handleClick("1")}>1</button>
        <button className="btn" onClick={() => handleClick("2")}>2</button>
        <button className="btn" onClick={() => handleClick("3")}>3</button>
        <button className="btn operator" onClick={() => handleClick("+")}>+</button>

        <button className="btn operator">+/−</button>
        <button className="btn" onClick={() => handleClick("0")}>0</button>
        <button className="btn" onClick={() => handleClick(".")}>.</button>
        <button className="btn equal" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;
