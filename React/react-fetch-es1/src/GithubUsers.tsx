import { useEffect, useState } from "react";
import GithubUser from "./GithubUser";

interface User {
  login: string;
}

function GithubUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    fetch("https://api.github.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <ul>
        {users.map((user) => (
          <li
            key={user.login}
            onClick={() => setSelectedUser(user.login)}
            style={{ cursor: "pointer" }}
          >
            {user.login}
          </li>
        ))}
      </ul>

      {selectedUser && (
        <GithubUser username={selectedUser} />
      )}
    </div>
  );
}

export default GithubUsers;