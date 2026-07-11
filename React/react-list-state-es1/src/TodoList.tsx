import { useState } from "react";

function TodoList() {
  const [items, setItems] = useState<string[]>([]);
  const [input, setInput] = useState("");

  function addTodo() {
    if (input.trim() === "") return;

    setItems([...items, input]);
    setInput("");
  }

  function resetTodos() {
    setItems([]);
  }

  function removeTodo(index: number) {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  }

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="New todo"
      />

      <button onClick={addTodo}>
        Add
      </button>

      <button onClick={resetTodos}>
        Reset
      </button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}

            <button onClick={() => removeTodo(index)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;