import { useNavigate, useParams, Link, useLocation } from "react-router-dom";
import { useUsersActions, useUsersState } from "../context/UsersContext";
import UserForm from "../components/UserForm";

export default function EditUserPage() {
  const { id } = useParams();
  const { users } = useUsersState();
  const { updateUser } = useUsersActions();
  const navigate = useNavigate();
  const location = useLocation();
  const existing = users.find((u) => String(u.id) === id);

  function handleSubmit(data) {
    updateUser(existing.id, data);
    navigate(`/users/${existing.id}`);
  }

  if (!existing)
    return (
      <div className="surface-card">
        User not found.{" "}
        <Link className="link-inline" to="/">
          Back
        </Link>
      </div>
    );

  const backTarget = location.state?.from || `/users/${existing.id}`;
  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  };

  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <div className="surface-card" style={{ padding: "1rem 1.25rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
          <button type="button" onClick={goBack} className="btn">
            Back
          </button>
          <h1 style={{ margin: 0 }}>Edit User</h1>
        </div>
        {backTarget !== `/users/${existing.id}` && (
          <div style={{ marginTop: ".4rem" }}>
            <Link className="link-inline" to={backTarget}>
              Return to previous
            </Link>
          </div>
        )}
      </div>
      <UserForm initial={existing} onSubmit={handleSubmit} />
    </div>
  );
}
