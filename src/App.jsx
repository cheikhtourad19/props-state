import { ColorBox } from "./ ColorBox";
import "./App.css";
import { Counter } from "./Counter";
import { ListeItems } from "./ListeItems";
import { NotesComponent } from "./NotesComponent";
import { TodoList } from "./TodoList";

function App() {
  return (
    <div>
      <Counter initialCount={20} Step={5} />
      <ListeItems
        initialItems={["React", "Angular", "VueJs"]}
        placeholder="Entrer un nouveau element"
      />
      <ColorBox
        initialColor="red"
        colorOptions={["#FF0000", "#00FF00", "#0000FF"]}
      />
      <NotesComponent initialNotes={[12, 15, 18]} />

      <TodoList />
    </div>
  );
}

export default App;
