import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";

const mockUsers = [
  {
    id: 1,
    name: "Leanne Graham",
    email: "leanne@example.com",
    company: { name: "Romaguera" },
  },
];

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve(mockUsers) })
  );
  localStorage.clear();
});

afterEach(() => {
  jest.resetAllMocks();
});

test("renders Users table after load", async () => {
  render(<App />);
  expect(screen.getByRole("status")).toHaveTextContent(/loading/i);
  await waitFor(() =>
    expect(screen.getByRole("heading", { name: /users/i })).toBeInTheDocument()
  );
  expect(screen.getByText(/Leanne Graham/)).toBeInTheDocument();
});
