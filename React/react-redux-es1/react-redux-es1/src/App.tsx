import { useState } from "react";

import {
  useAppDispatch,
  useAppSelector,
} from "./store/hooks";

import { fetchGithubUser } from "./store/usersThunk";

function App() {
  const dispatch = useAppDispatch();

  const [username, setUsername] = useState("");

  const users = useAppSelector(
    (state) => state.users.users
  );

  const loading = useAppSelector(
    (state) => state.users.loading
  );

  const error = useAppSelector(
    (state) => state.users.error
  );

  return (
    <div>
      <h1>Redux Github Users</h1>

      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Github username"
      />

      <button
        onClick={() => dispatch(fetchGithubUser(username))}
      >
        Cerca
      </button>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.login})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;