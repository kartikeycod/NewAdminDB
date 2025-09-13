import { useEffect, useState } from "react";
import { submissionDB } from "./supabaseClients";
import "./ProblemDashboard.css";

function ProblemDashboard({ user, goBack }) {
  const [complaints, setComplaints] = useState([]);

  // Fetch complaints
  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        let query = submissionDB.from("submissions").select("*");

        if (!user.isprocter) {
          query = query.eq("heading", user.department);
        }

        const { data, error } = await query.order("created_at", { ascending: false });

        if (error) throw error;
        setComplaints(data || []);
      } catch (err) {
        console.error("Error fetching complaints:", err);
      }
    };

    fetchComplaints();
  }, [user]);

  // Update complaint
  const updateComplaint = async (id, priority, daysRemaining) => {
    try {
      const { error } = await submissionDB
        .from("submissions")
        .update({
          priority,
          days_remaining: daysRemaining,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (error) throw error;

      setComplaints((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, priority, days_remaining: daysRemaining } : c
        )
      );
    } catch (err) {
      console.error("Error updating complaint:", err);
    }
  };

  return (
    <div className="problem-dashboard">
      <button className="back-btn" onClick={goBack}>
        ← Back
      </button>

      <h2 style={{ color: "#fff" }}>Complaints</h2>

      <div className="complaints-grid">
        {complaints.length === 0 ? (
          <p style={{ color: "#fff" }}>No complaints available.</p>
        ) : (
          complaints.map((c) => (
            <div key={c.id} className="complaint-card">
              <h3>{c.heading}</h3>
              <p><b>Report No:</b> {c.report_number}</p>
              <p><b>User:</b> {c.email}</p>
              <p><b>Description:</b> {c.description}</p>
              <p><b>City:</b> {c.city} | <b>Locality:</b> {c.locality}</p>
              <p><b>Ward:</b> {c.ward}</p>
              <p><b>Status:</b> {c.status || "Pending"}</p>
              {c.image_url && <img src={c.image_url} alt="Complaint" />}

              {/* Editable fields */}
              <div className="update-section">
                <label>
                  Priority:
                  <select
                    value={c.priority || ""}
                    onChange={(e) =>
                      setComplaints((prev) =>
                        prev.map((comp) =>
                          comp.id === c.id
                            ? { ...comp, priority: e.target.value }
                            : comp
                        )
                      )
                    }
                  >
                    <option value="">Select Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </label>

                <label>
                  Days Remaining:
                  <input
                    type="number"
                    placeholder="Enter days remaining"
                    value={c.days_remaining || ""}
                    onChange={(e) =>
                      setComplaints((prev) =>
                        prev.map((comp) =>
                          comp.id === c.id
                            ? { ...comp, days_remaining: e.target.value }
                            : comp
                        )
                      )
                    }
                  />
                </label>

                <button
                  className="update-btn"
                  onClick={() => updateComplaint(c.id, c.priority, c.days_remaining)}
                >
                  Update
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProblemDashboard;
