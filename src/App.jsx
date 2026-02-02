import { useState } from "react";
import Login from "./pages/Login";
import Feed from "./pages/Feed";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return token
    ? <Feed token={token} logout={logout} />
    : <Login setToken={setToken} />;
}

export default App;
