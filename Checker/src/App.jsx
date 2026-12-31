import { useState } from "react";
import { validateNumber } from "./utils/validator";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);

  const handleValidate = () => {
    const numbers = input
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    setResults(numbers.map((number) => ({
      number,
      ...validateNumber(number)
    })));
  };

  const handleClear = () => {
    setInput("");
    setResults([]);
  };

  return (
    <div className="container">
      <h1>CIN & LLPIN Checker</h1>
      <p>Validate Indian company and LLP identification numbers.</p>

      <textarea
        placeholder="Enter CIN or LLPIN numbers, one per line..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="buttons">
        <button onClick={handleValidate}>Validate</button>
        <button className="clear" onClick={handleClear}>Clear</button>
      </div>

      {results.length > 0 && (
        <div className="results">
          <h2>Validation Results</h2>

          {results.map((item, index) => (
            <div className="result-card" key={index}>
              <h3>{item.number}</h3>

              <p>
                Status:{" "}
                <strong className={item.valid ? "valid" : "invalid"}>
                  {item.valid ? "Valid format" : "Invalid"}
                </strong>
              </p>

              <p>Type: {item.type}</p>
              <p>Reason: {item.reason}</p>

              {item.details && (
                <>
                  {Object.entries(item.details).map(([key, value]) => (
                    <p key={key}>
                      {key.replace(/([A-Z])/g, " $1")}: {value}
                    </p>
                  ))}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;