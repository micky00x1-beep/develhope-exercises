import { useState } from "react";

interface LoginProps {
  onLogin: (data: {
    username: string;
    password: string;
    remember: boolean;
  }) => void;
}

function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  function handleLogin() {
    onLogin({
      username,
      password,
      remember,
    });
  }

  function handleReset() {
    setUsername("");
    setPassword("");
    setRemember(false);
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <label>
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
        Remember
      </label>

      <br />

      <button
        onClick={handleLogin}
        disabled={username === "" || password === ""}
      >
        Login
      </button>

      <button onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default Login;