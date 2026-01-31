import { useState } from "react";

export function NotesComponent(props) {
  let [notes, setNotes] = useState(props.initialNotes);
  let [inputValue, setInputValue] = useState("");

  const addNote = () => {
    if (inputValue.trim() === "") return;
    if (inputValue < 0 || inputValue > 20) return;
    setNotes([...notes, inputValue]);
    setInputValue("");
  };
  return (
    <div>
      <ul>
        {notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addNote}>Add Note</button>
    </div>
  );
}
