import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);

  
  const calculateFactorial = () => {
    const num = parseInt(number);

    if (isNaN(num) || num < 0) {
      setResult("❌ Please enter a valid non-negative number");
      return;
    }

    let factorial = 1;
    for (let i = 1; i <= num; i++) {
      factorial *= i;
    }

    setResult(`✅ Factorial of ${num} is ${factorial}`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🧮 Factorial Calculator</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
        style={{ padding: "10px", fontSize: "16px", marginRight: "10px" }}
      />
      <button
        onClick={calculateFactorial}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          background: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Calculate
      </button>
      <p style={{ marginTop: "20px", fontSize: "18px", fontWeight: "bold" }}>
        {result}
      </p>
    </div>
  );
}

export default App;
