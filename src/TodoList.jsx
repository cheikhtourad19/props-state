import { useState } from "react";

export function TodoList(props) {
  let [items, setItems] = useState([]);
  let [inputNom, setInputNom] = useState("");
  let [inputPriorite, setInputPriorite] = useState("");

  const addItem = () => {
    setItems([
      ...items,
      { nom: inputNom, priorite: inputPriorite, termine: false },
    ]);
    setInputNom("");
    setInputPriorite("");
  };
  const markTermine = (index) => {
    const newItems = [...items];
    newItems[index].termine = true;
    setItems(newItems);
  };
  const supprimerItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  return (
    <div>
      {items.map((item, index) => (
        <div key={index}>
          <span>
            {item.nom} - {item.priorite} -{" "}
            {item.termine ? "Terminé" : "En cours"}
          </span>
          {item.termine ? (
            "Terminé"
          ) : (
            <button onClick={() => markTermine(index)}>Marquer termine</button>
          )}

          <button onClick={() => supprimerItem(index)}>Supprimer</button>
        </div>
      ))}

      <button onClick={addItem}>Ajouter</button>
      <input
        placeholder="Nom"
        value={inputNom}
        onChange={(e) => setInputNom(e.target.value)}
      />
      <select
        name="priorite"
        id="priorite"
        value={inputPriorite}
        onChange={(e) => setInputPriorite(e.target.value)}
      >
        <option value="Hausse">Hausse</option>
        <option value="Moyenne">Moyenne</option>
        <option value="Basse">Basse</option>
      </select>

      <p>Total items: {items.length}</p>
      <p>
        total taches termine : {items.filter((item) => item.termine).length}
      </p>
    </div>
  );
}
