import { useState } from "react";

export function Counter(props) {
  let [count, setCount] = useState(props.initialCount);

  const increment = () => {
    setCount(count + props.Step);
  };
  const decrement = () => {
    setCount(count - props.Step);
  };

  return (
    <div>
      Compteur : {count}
      <br />
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
