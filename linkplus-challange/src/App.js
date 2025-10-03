import { UsersProvider } from "./context/UsersContext";
import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <ThemeProvider>
      <UsersProvider>
        <main className="app-shell">
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: "1rem",
            }}
          >
            <ThemeToggle />
          </div>
          <AppRoutes />
        </main>
      </UsersProvider>
    </ThemeProvider>
  );
}

export default App;
