import { useState } from "react";
import AdminLogin from "./AdminLogin";
import ProblemDashboard from "./ProblemDashboard";
import Priority from "./Priority";
import Leaderboard from "./Leaderboard"; // Import Leaderboard component
import "./App.css";
import Feedback from "./Feedback"; // Import Feedback component
import Dashboard from "./Dashboard"; // Import Dashboard component

function App() {
  const [user, setUser] = useState(null);
  const [activeFeature, setActiveFeature] = useState(null);

  const features = [
    { title: "Dashboard", desc: "Overview of analytics and stats", color: "#ff6b6b" },
    { title: "Problem Dashboard", desc: "Track and manage reported issues", color: "#f7b32b" },
    { title: "Leaderboard", desc: "Top performing departments", color: "#6bc1ff" },
    { title: "Priority Problems", desc: "View urgent issues", color: "#6aff95" },
    { title: "Feedback", desc: "Collect and review user feedback", color: "#d36aff" },
  ];

  const handleLogout = () => setUser(null);

  // Show Problem Dashboard
  if (activeFeature === "Problem Dashboard") {
    return (
      <div className="homepage-container">
        <nav className="navbar">
          <div className="logo">CivicSnap Admin</div>
          <div className="nav-user">
            Hello, {user.email} ({user.isprocter ? "Proctor" : user.department})
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </nav>

        <ProblemDashboard user={user} goBack={() => setActiveFeature(null)} />

        <footer className="footer">
          &copy; {new Date().getFullYear()} CivicSnap Admin. All rights reserved.
        </footer>
      </div>
    );
  }

  // Show Priority Problems
  if (activeFeature === "Priority Problems") {
    return (
      <div className="homepage-container">
        <nav className="navbar">
          <div className="logo">CivicSnap Admin</div>
          <div className="nav-user">
            Hello, {user.email} ({user.isprocter ? "Proctor" : user.department})
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </nav>

        <Priority goBack={() => setActiveFeature(null)} />

        <footer className="footer">
          &copy; {new Date().getFullYear()} CivicSnap Admin. All rights reserved.
        </footer>
      </div>
    );
  }

  // Show Leaderboard
  if (activeFeature === "Leaderboard") {
    return (
      <div className="homepage-container">
        <nav className="navbar">
          <div className="logo">CivicSnap Admin</div>
          <div className="nav-user">
            Hello, {user.email} ({user.isprocter ? "Proctor" : user.department})
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </nav>

        <Leaderboard goBack={() => setActiveFeature(null)} />

        <footer className="footer">
          &copy; {new Date().getFullYear()} CivicSnap Admin. All rights reserved.
        </footer>
      </div>
    );
  }
  if (activeFeature === "Feedback") {
    return (
      <div className="homepage-container">
        <nav className="navbar">
          <div className="logo">CivicSnap Admin</div>
          <div className="nav-user">
            Hello, {user.email} ({user.isprocter ? "Proctor" : user.department})
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </nav>

        <Feedback goBack={() => setActiveFeature(null)} />

        <footer className="footer">
          &copy; {new Date().getFullYear()} CivicSnap Admin. All rights reserved.
        </footer>
      </div>
    );
  }
  if (activeFeature === "Dashboard") {
  return (
    <div className="homepage-container">
      <nav className="navbar">
        <div className="logo">CivicSnap Admin</div>
        <div className="nav-user">
          Hello, {user.email} ({user.isprocter ? "Proctor" : user.department})
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <Dashboard goBack={() => setActiveFeature(null)} />

      <footer className="footer">
        &copy; {new Date().getFullYear()} CivicSnap Admin. All rights reserved.
      </footer>
    </div>
  );
}


  // Show login if not logged in
  if (!user) return <AdminLogin onLogin={(data) => setUser(data)} />;

  // Homepage
  return (
    <div className="homepage-container">
      <nav className="navbar">
        <div className="logo">CivicSnap Admin</div>
        <div className="nav-user">
          Hello, {user.email} ({user.isprocter ? "Proctor" : user.department})
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <section className="features">
        <h1>Welcome to the Admin Dashboard</h1>
        <p>Manage complaints, track priorities, and view department stats</p>

        <div className="feature-grid">
          {features.map((f) => (
            <div
              key={f.title}
              className="feature-card"
              style={{ backgroundColor: f.color }}
              onClick={() => setActiveFeature(f.title)}
            >
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact">
        <h2>Contact the Maintainer</h2>
        <p>Email: <a href="mailto:maintainer@civicsnap.com">maintainer@civicsnap.com</a></p>
        <p>Phone: +91 12345 67890</p>
      </section>

      <footer className="footer">
        &copy; {new Date().getFullYear()} CivicSnap Admin. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
