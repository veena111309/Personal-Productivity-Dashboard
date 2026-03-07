import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">

      <h1>Personal Productivity Dashboard</h1>

      <p>Track your daily tasks and improve productivity</p>

      <Link to="/dashboard">
        <button>Go to Dashboard</button>
      </Link>

    </div>
  );
}

export default Home;