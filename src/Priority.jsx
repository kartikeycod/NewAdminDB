import React, { useEffect, useState } from "react";
import { submissionDB } from "./supabaseClients";
import "./Priority.css";

const Priority = ({ goBack }) => {
  const [highPrioritySubmissions, setHighPrioritySubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await submissionDB
        .from("submissions")
        .select("*")
        .eq("priority", "High")
        .order("created_at", { ascending: false });

      if (error) {
        setError("Failed to fetch priority problems");
        console.error(error);
      } else {
        setHighPrioritySubmissions(data);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading priority problems...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="priority-wrapper">
      <button className="back-btn" onClick={goBack}>← Back</button>
      {highPrioritySubmissions.length === 0 ? (
        <p>No high priority problems found.</p>
      ) : (
        <div className="priority-container">
          {highPrioritySubmissions.map((item) => (
            <div key={item.id} className="priority-card">
              <h3>{item.heading || "No Heading"}</h3>
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.heading || "Priority Submission Image"}
                  className="priority-image"
                />
              )}
              <p>{item.description || "No description provided"}</p>
              <p><strong>User Email:</strong> {item.email}</p>
              <p><strong>Location:</strong> {item.city || "-"}, {item.locality || "-"}, Ward: {item.ward || "-"}</p>
              <p><strong>Coordinates:</strong> {item.latitude ?? "-"}, {item.longitude ?? "-"}</p>
              <p><strong>Priority:</strong> {item.priority}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Priority;
