import { useLocation } from "react-router-dom";

export default function Admin() {
  const location = useLocation();
  const subRole = location.state?.subRole || "Admin";

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome, <b>{subRole}</b></p>
    </div>
  );
}
