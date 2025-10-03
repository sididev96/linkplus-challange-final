import { useNavigate, Link } from "react-router-dom";
import UserForm from "../components/UserForm";
import { useUsersActions } from "../context/UsersContext";

export default function NewUserPage() {
  const { addUser } = useUsersActions();
  const navigate = useNavigate();

  function handleSubmit(data) {
    const created = addUser(data);
    navigate(`/users/${created.id}`);
  }

  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <div className="surface-card" style={{ padding: "1rem 1.25rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
          <Link to="/" className="btn">
            Back
          </Link>
          <h1 style={{ margin: 0 }}>Add User</h1>
        </div>
      </div>
      <UserForm onSubmit={handleSubmit} />
    </div>
  );
}
