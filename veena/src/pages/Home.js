import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to Personal Productivity Dashboard</h1>
      <p>Manage your daily tasks efficiently</p>

      <Link to="/dashboard">
        <button>Go to Dashboard</button>
      </Link>
    </div>
  );
}

export default Home;