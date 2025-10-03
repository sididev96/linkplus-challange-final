import { useUsersState } from "../context/UsersContext";
import Loader from "../components/Loader";
import UserList from "../components/UserList";

export default function UsersPage() {
  const { users, loading, error } = useUsersState();
  if (loading) return <Loader />;
  if (error)
    return <div style={{ color: "crimson" }}>Error: {error.message}</div>;
  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div className="surface-card" style={{ padding: "1rem 1.25rem" }}>
        <h1 style={{ margin: 0 }}>Users</h1>
        <p
          style={{
            margin: ".35rem 0 0",
            fontSize: ".8rem",
            color: "var(--color-text-light)",
          }}
        >
          Manage and explore the user directory.
        </p>
      </div>
      <UserList users={users} />
    </div>
  );
}
