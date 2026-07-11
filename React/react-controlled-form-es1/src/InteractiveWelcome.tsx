import { useState } from "react";
import Welcome from "./Welcome";

function InteractiveWelcome() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Insert your name"
      />

      <Welcome name={name} />
    </div>
  );
}

export default InteractiveWelcome;