import { Link } from "react-router-dom";

const AdminDashboard = () => (
  <div>
    <h2>Admin Dashboard</h2>
    <Link to="/users">Users</Link>
    <br />
    <Link to="/projects">Projects</Link>
  </div>
);

export default AdminDashboard;
