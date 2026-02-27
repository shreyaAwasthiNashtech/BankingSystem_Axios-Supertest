import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";

function App() {
  const token = localStorage.getItem("token");

  return token ? <Dashboard /> : <LoginPage />;
}

export default App;