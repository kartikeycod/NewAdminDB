import React from "react";
import "./Leaderboard.css";

const firstNames = [
  "Aarav", "Ananya", "Aditya", "Deepika", "Rohan", "Priya", "Vikram",
  "Neha", "Karan", "Sanya", "Sai", "Aisha", "Raj", "Meera", "Arjun",
  "Isha", "Nikhil", "Sneha", "Rishi", "Anjali", "Kabir", "Tanya",
  "Varun", "Alia", "Manav", "Sonal", "Kunal", "Divya", "Riya",
  "Shaurya", "Pooja", "Dev", "Rashmi", "Mohan", "Simran", "Vishal",
  "Kavya", "Rajat", "Trisha", "Siddharth", "Ira", "Rakesh", "Shreya",
  "Harsh", "Neelam", "Arnav", "Diya", "Suraj", "Anika", "Rahul"
];

const surnames = [
  "Sharma", "Gupta", "Patel", "Singh", "Kumar", "Mehta", "Joshi",
  "Reddy", "Malhotra", "Nair", "Jain", "Chopra", "Das", "Verma",
  "Kapoor", "Rao", "Ghosh", "Iyer", "Saxena", "Desai", "Bhatia",
  "Chatterjee", "Sinha", "Mukherjee", "Nandan", "Dutta", "Agarwal",
  "Khanna", "Bose", "Sood", "Bhattacharya", "Tripathi", "Sethi",
  "Narayan", "Kohli", "Mathur", "Pillai", "Khandelwal", "Thakur",
  "Chawla", "Chaudhary", "Ahuja", "Gill", "Mishra", "Bhaskar",
  "Tiwari", "Bhatt"
];

const roles = [
  "Community Champion",
  "Active Reporter",
  "Civic Hero",
  "Good Citizen",
  "Neighborhood Watch",
  "Quick Responder"
];

const getRandomInt = (max) => Math.floor(Math.random() * max);

const randomAvatar = (i) =>
  `https://randomuser.me/api/portraits/${i % 2 === 0 ? "men" : "women"}/${i % 100}.jpg`;

const Leaderboard = ({ goBack }) => {
  const data = Array.from({ length: 50 }, (_, i) => {
    const name = `${firstNames[i % firstNames.length]} ${surnames[i % surnames.length]}`;
    const role = roles[i % roles.length];
    const reports = 24 - i > 0 ? 24 - i : getRandomInt(15) + 5;
    return {
      rank: i + 1,
      name,
      role,
      reports,
      avatar: randomAvatar(i + 10),
    };
  });

  return (
    <div className="leaderboard-bg">
      <button className="back-btn" onClick={goBack}>← Back</button>
      <div className="leaderboard-title">
        <span role="img" aria-label="medal">🏅</span> Top Contributors
      </div>
      <div className="leaderboard-list">
        {data.map((entry) => (
          <div className="leaderboard-row" key={entry.rank}>
            <div className="rank-col">#{entry.rank}</div>
            <div className="photo-name-col">
              <img className="avatar" src={entry.avatar} alt={entry.name} />
              <div>
                <div className="name">{entry.name}</div>
                <div className="role">{entry.role}</div>
              </div>
            </div>
            <div className="report-count">
              <span className="reports-green">{entry.reports} Reports</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
