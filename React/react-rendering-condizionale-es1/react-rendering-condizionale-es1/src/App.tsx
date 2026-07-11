import Welcome from "./Welcome";

function App() {
  const name = "John";
  const age = 25;

  return (
    <div>
      <Welcome name={name} age={age} />
    </div>
  );
}

export default App;