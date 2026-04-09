import axios from "axios";

function Navbar() {

  const logout = () => {
    axios.get("http://localhost:8081/api/auth/logout", {
      withCredentials: true
    }).then(() => {
      window.location.href = "/";
    });
  };

  return (
    <div className="navbar">
      <h3>Resource Library</h3>
      <button className="logout-btn" onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;