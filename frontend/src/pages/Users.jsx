import { useEffect, useState } from "react";
import api from "../api/api";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {users.map((u) => (
        <p key={u._id}>
          {u.name} - {u.role}
        </p>
      ))}
    </div>
  );
};

export default Users;
