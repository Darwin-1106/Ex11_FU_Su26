import { useState } from "react";

function Ex2() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");

  const compute = () => {
    const a = parseFloat(first);
    const b = parseFloat(second);
    let res;
    if (operator === "+") res = a + b;
    else if (operator === "-") res = a - b;
    else if (operator === "*") res = a * b;
    else if (operator === "/") res = b !== 0 ? a / b : "Error";
    setResult(res);
  };

  return (
    <div>
      <div>
        <label>First: </label>
        <input type="number" value={first} onChange={(e) => setFirst(e.target.value)} />
      </div>
      <div>
        <label>Second: </label>
        <input type="number" value={second} onChange={(e) => setSecond(e.target.value)} />
      </div>
      <div>
        <label>Operator </label>
        <select value={operator} onChange={(e) => setOperator(e.target.value)}>
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>
      </div>
      <button onClick={compute}>Compute</button>
      <div>
        <label>Result: </label>
        <input type="text" value={result} readOnly />
      </div>
    </div>
  );
}

export default Ex2;
