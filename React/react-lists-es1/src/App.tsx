import Colors from "./Colors";

function App() {
  const colors = [
    { id: 1, name: "Red" },
    { id: 2, name: "Blue" },
    { id: 3, name: "Green" },
    { id: 4, name: "Yellow" },
  ];

  return (
    <div>
      <Colors items={colors} />
    </div>
  );
}

export default App;
