import { BrowserRouter, Routes, Route } from "react-router-dom";
import UsersPage from "../pages/UsersPage";
import NewUserPage from "../pages/NewUserPage";
import EditUserPage from "../pages/EditUserPage";
import UserDetail from "../components/UserDetail";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/new" element={<NewUserPage />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="/users/:id/edit" element={<EditUserPage />} />
        <Route
          path="*"
          element={<div style={{ padding: "1rem" }}>Not Found</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}
