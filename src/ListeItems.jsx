import { useState } from "react";

export function ListeItems(props) {
  let [items, setItems] = useState(props.initialItems);
  let [inputValue, setInputValue] = useState("");

  const addItem = () => {
    setItems([...items, inputValue]);
    setInputValue("");
  };

  return (
    <div>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <input
        placeholder={props.placeholder}
        onChange={(e) => setInputValue(e.target.value)}
        value={inputValue}
      />
      <button onClick={addItem}>Ajouter </button>
    </div>
  );
}
