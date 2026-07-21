import { useState } from "react";
// import { useState } from "react";
function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div>
      <h2>Counter</h2>

      <button onClick={decrement}>-</button>

      <h1>{count}</h1>

      <button onClick={increment}>+</button>
    </div>
  );
}

export default App;