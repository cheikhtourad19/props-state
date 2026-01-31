import { useState } from "react";

export function ColorBox(props) {
  let [color, setColor] = useState(props.initialColor);

  const changeColor = () => {
    const randomColor =
      props.colorOptions[Math.floor(Math.random() * props.colorOptions.length)];
    setColor(randomColor);
  };
  return (
    <div>
      <div
        style={{
          width: "100px",
          height: "100px",
          backgroundColor: color,
        }}
      ></div>
      <button onClick={changeColor}>Changer de couleur </button>
    </div>
  );
}
