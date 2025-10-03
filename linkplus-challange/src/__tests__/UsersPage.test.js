import { render, screen } from "@testing-library/react";
import UsersPage from "../pages/UsersPage";
import { MemoryRouter } from "react-router-dom";

jest.mock("../context/UsersContext", () => ({
  useUsersState: () => ({ users: [], loading: false, error: null }),
  useUsersActions: () => ({ deleteUser: jest.fn() }),
}));

test("renders Users heading", () => {
  render(
    <MemoryRouter>
      <UsersPage />
    </MemoryRouter>
  );
  expect(screen.getByRole("heading", { name: /users/i })).toBeInTheDocument();
  expect(screen.getByText(/no users found\./i)).toBeInTheDocument();
});
