import Register from "../components/Register";
import Login from "../components/Login";

export default function Home({ setToken }) {
  return (
    <div>
      <Register />
      <Login setToken={setToken} />
    </div>
  );
}