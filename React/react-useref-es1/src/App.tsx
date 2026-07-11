import FocusableInput from "./FocusableInput";
import StrictModeComponent from "./StrictModeComponent";
import Counter from "./Counter";

function App() {
  return (
    <div>
      <FocusableInput />

      <hr />

      <StrictModeComponent />

      <hr />

      <Counter initialValue={0} />
    </div>
  );
}

export default App;
