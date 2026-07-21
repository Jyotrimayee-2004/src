import { useState } from "react";
// import { useState } from "react";

function App() {
  const [number, setNumber] = useState("");

  return (
    <div>
      <h2>Square Calculator</h2>

      <input
        type="number"
        placeholder="Enter Number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <h3>Square: {number * number}</h3>
    </div>
  );
}

export default App;