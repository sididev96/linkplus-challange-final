import { useMemo, useState, useEffect, useCallback } from "react";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";
import { Link } from "react-router-dom";
import { useUsersActions } from "../context/UsersContext";

export default function UserList({ users, pageSize = 5 }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const { deleteUser } = useUsersActions();

  const filtered = useMemo(() => {
    const term = query.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        (u.company?.name || "").toLowerCase().includes(term)
    );
  }, [users, query]);

  const sorted = useMemo(() => {
    if (sort === "newest") {
      return [...filtered].sort(
        (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
      );
    }
    const [field, dir] = sort.split("-");
    return [...filtered].sort((a, b) => {
      const rawA = field === "company" ? a.company?.name : a[field];
      const rawB = field === "company" ? b.company?.name : b[field];
      const av =
        typeof rawA === "string" ? rawA.toLowerCase() : (rawA ?? "").toString();
      const bv =
        typeof rawB === "string" ? rawB.toLowerCase() : (rawB ?? "").toString();
      if (av < bv) return dir === "asc" ? -1 : 1;
      if (av > bv) return dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sort]);

  const totalPages = Math.ceil(sorted.length / pageSize) || 1;

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageItems = sorted.slice((page - 1) * pageSize, page * pageSize);

  const handleQuery = useCallback((q) => {
    setQuery(q);
    setPage(1);
  }, []);
  function handleSort(e) {
    setSort(e.target.value);
    setPage(1);
  }

  const from = pageItems.length ? (page - 1) * pageSize + 1 : 0;
  const to = (page - 1) * pageSize + pageItems.length;
  const rangeText = `${from}-${to} of ${sorted.length}`;

  return (
    <div className="surface-card" style={{ padding: "1.25rem" }}>
      <div className="app-header-bar">
        <SearchBar onChange={handleQuery} />
        <div style={{ display: "flex", gap: ".75rem", alignItems: "center" }}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: ".35rem",
              fontSize: ".7rem",
              fontWeight: 600,
              letterSpacing: ".5px",
              textTransform: "uppercase",
              color: "var(--color-text-light)",
            }}
          >
            Sort
            <select value={sort} onChange={handleSort} className="select-input">
              <option value="newest">Newest</option>
              <option value="name-asc">Name ↑</option>
              <option value="name-desc">Name ↓</option>
              <option value="email-asc">Email ↑</option>
              <option value="email-desc">Email ↓</option>
              <option value="company-asc">Company ↑</option>
              <option value="company-desc">Company ↓</option>
            </select>
          </label>
          <Link to="/new" className="btn btn-primary">
            Add User
          </Link>
        </div>
      </div>
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Company</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((u) => (
              <tr key={u.id}>
                <td data-label="Name">
                  <Link className="link-inline" to={`/users/${u.id}`}>
                    {u.name}
                  </Link>
                </td>
                <td data-label="Email">{u.email}</td>
                <td data-label="Company">{u.company?.name}</td>
                <td data-label="Actions" className="actions-inline">
                  <Link className="btn" to={`/users/${u.id}/edit`}>
                    Edit
                  </Link>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!pageItems.length && (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    textAlign: "center",
                    padding: "1.5rem",
                    fontSize: ".85rem",
                    color: "var(--color-text-light)",
                  }}
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Pagination
        page={page}
        totalPages={totalPages}
        onPage={(p) => setPage(p)}
        rangeText={rangeText}
      />
    </div>
  );
}
