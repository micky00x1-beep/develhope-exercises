import InteractiveWelcome from "./InteractiveWelcome";
import Login from "./Login";

function App() {
  const handleLogin = (data: {
    username: string;
    password: string;
    remember: boolean;
  }) => {
    console.log(data);
  };

  return (
    <div>
      <InteractiveWelcome />
      <hr />
      <Login onLogin={handleLogin} />
    </div>
  );
}

export default App;
