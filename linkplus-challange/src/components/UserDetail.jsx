import { Link, useParams } from "react-router-dom";
import { useUsersState } from "../context/UsersContext";

export default function UserDetail() {
  const { id } = useParams();
  const { users } = useUsersState();
  const user = users.find((u) => String(u.id) === id);
  if (!user)
    return (
      <div className="surface-card">
        User not found.{" "}
        <Link className="link-inline" to="/">
          Back
        </Link>
      </div>
    );
  const addr = user.address || {};
  return (
    <div className="surface-card detail-grid" style={{ maxWidth: 640 }}>
      <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
        <Link className="btn" to="/">
          Back
        </Link>
        <h2 style={{ margin: 0 }}>{user.name}</h2>
        <span className="badge">User</span>
      </div>
      <div className="field-row">
        <strong>Email</strong> {user.email}
      </div>
      <div className="field-row">
        <strong>Phone</strong> {user.phone || "—"}
      </div>
      <div className="field-row">
        <strong>Company</strong> {user.company?.name || "—"}
      </div>
      <div className="field-row">
        <strong>Website</strong> {user.website || "—"}
      </div>
      <div className="field-row">
        <strong>Address</strong> {addr.street} {addr.suite} {addr.city && ","}{" "}
        {addr.city} {addr.zipcode}
      </div>
      {addr.geo && (
        <div className="field-row">
          <strong>Map</strong>{" "}
          <a
            className="link-inline"
            rel="noreferrer"
            target="_blank"
            href={`https://www.google.com/maps?q=${addr.geo.lat},${addr.geo.lng}`}
          >
            Open location
          </a>
        </div>
      )}
      <div style={{ marginTop: ".75rem" }}>
        <Link className="btn btn-primary" to={`/users/${user.id}/edit`}>
          Edit User
        </Link>
      </div>
    </div>
  );
}
