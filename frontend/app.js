import { useState } from "react";
import Home from "./pages/Home";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const [token, setToken] = useState("");

  return (
    <div style={{ margin: "20px" }}>
      {!token ? <Home setToken={setToken}/> : <DashboardPage token={token}/>}
    </div>
  );
}

export default App;