import React, { useState, useMemo } from "react";

function PrimeList() {
  const [input, setInput] = useState(""); // unrelated state
  const numbers = Array.from({ length: 10000 }, (_, i) => i + 1);

  // useMemo to avoid recalculating primes on every render
  const primes = useMemo(() => {
    console.log("Calculating primes...");
    const isPrime = (num) => {
      if (num < 2) return false;
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
      }
      return true;
    };
    return numbers.filter(isPrime);
  }, [numbers]); // run only when numbers array changes

  return (
    <div className="container">
      <h1>useMemo Prime Numbers Example</h1>

      <input
        type="text"
        placeholder="Type something..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <p>Total Primes: {primes.length}</p>
      <div className="prime-list">
        {primes.slice(0, 100).map((p) => ( // display first 100 primes for performance
          <span key={p}>{p}, </span>
        ))}
        ...
      </div>
    </div>
  );
}

export default PrimeList;
