import React, { useState } from "react";
import "./Feedback.css";

const initialFeedbacks = [
  { id: 1, name: "Ravi Sharma", feedback: "Road repairs need urgent attention in my area.", response: "" },
  { id: 2, name: "Sneha Patel", feedback: "Street lighting is poor, making it unsafe at night.", response: "" },
  { id: 3, name: "Manish Kumar", feedback: "Garbage collection is inconsistent and causes hygiene issues.", response: "" },
  { id: 4, name: "Pooja Singh", feedback: "Public parks lack maintenance and are often littered.", response: "" },
  { id: 5, name: "Deepak Mehta", feedback: "Water supply is erratic and needs improvement.", response: "" },
  { id: 6, name: "Neha Joshi", feedback: "Traffic signals at major intersections are faulty.", response: "" },
  { id: 7, name: "Rohit Desai", feedback: "Drainage systems overflow during rains causing floods.", response: "" },
  { id: 8, name: "Anjali Rao", feedback: "Public toilets are unhygienic and insufficient.", response: "" },
  { id: 9, name: "Arjun Nair", feedback: "Timely response to complaints should be improved.", response: "" },
  { id: 10, name: "Kavita Singh", feedback: "More waste segregation bins are needed in residential areas.", response: "" },
  { id: 11, name: "Vikram Sharma", feedback: "Sidewalks are poorly maintained, dangerous for pedestrians.", response: "" },
  { id: 12, name: "Simran Kaur", feedback: "Noise pollution controls are not enforced properly.", response: "" },
  { id: 13, name: "Suresh Patel", feedback: "Lack of proper signage on roads causes confusion.", response: "" },
  { id: 14, name: "Riya Sharma", feedback: "Public transport timings are unreliable and crowded.", response: "" },
  { id: 15, name: "Nikhil Verma", feedback: "Green cover should be increased in urban areas.", response: "" },
  { id: 16, name: "Neelam Joshi", feedback: "Clean drinking water is not available in some localities.", response: "" },
  { id: 17, name: "Harish Jain", feedback: "Improvement needed in street cleaning frequency.", response: "" },
  { id: 18, name: "Anita Kapoor", feedback: "Public grievances hotline is often unreachable.", response: "" },
  { id: 19, name: "Sanjay Gupta", feedback: "CCTV cameras are needed in high-crime areas.", response: "" },
  { id: 20, name: "Pallavi Desai", feedback: "Traffic management during peak hours is ineffective.", response: "" },
  { id: 21, name: "Rahul Sharma", feedback: "More public benches and resting spots in busy areas.", response: "" },
  { id: 22, name: "Meena Joshi", feedback: "Awareness campaigns on cleanliness should be increased.", response: "" },
  { id: 23, name: "Kunal Mehta", feedback: "Illegal dumping of garbage in vacant lots continues.", response: "" },
  { id: 24, name: "Divya Sharma", feedback: "Authority response time to street repair requests is slow.", response: "" },
  { id: 25, name: "Ajay Verma", feedback: "Need better facilities for differently-abled in public areas.", response: "" },
  { id: 26, name: "Sonal Patel", feedback: "Encroachment on footpaths restricts pedestrian movement.", response: "" },
  { id: 27, name: "Vishal Rao", feedback: "Street vendors need regulation to avoid blocking roads.", response: "" },
  { id: 28, name: "Tanya Singh", feedback: "Proper drainage installation needed in low-lying areas.", response: "" },
  { id: 29, name: "Mohan Desai", feedback: "Public waste bins are often overflowing.", response: "" },
  { id: 30, name: "Preeti Kapoor", feedback: "Graffiti and vandalism in public spaces should be addressed.", response: "" },
  { id: 31, name: "Rajesh Kumar", feedback: "Illegal parking regularly blocks emergency vehicle access.", response: "" },
  { id: 32, name: "Sangeeta Sharma", feedback: "Sanitation workers need better equipment and support.", response: "" },
  { id: 33, name: "Akash Patel", feedback: "Awareness drives on water conservation should be expanded.", response: "" },
  { id: 34, name: "Shreya Jain", feedback: "Public complaint portal needs simplification and responsiveness.", response: "" },
  { id: 35, name: "Nitin Verma", feedback: "Footpaths should be made more accessible for elderly.", response: "" }
];

const Feedback = ({ goBack }) => {
  const [feedbacks, setFeedbacks] = useState(initialFeedbacks);

  const handleResponseChange = (id, value) => {
    setFeedbacks((prev) =>
      prev.map((fb) => (fb.id === id ? { ...fb, response: value } : fb))
    );
  };

  const handleResponseSubmit = (id) => {
    const fb = feedbacks.find((f) => f.id === id);
    alert(`Response sent to ${fb.name}:\n"${fb.response || "<No response>"}"`);
    // Incorporate API call here to persist response if needed
  };

  return (
    <div className="feedback-wrapper">
      <button className="back-btn" onClick={goBack}>← Back</button>
      <h2>Feedback on Authorities' Work</h2>
      {feedbacks.length === 0 ? (
        <p>No feedback available.</p>
      ) : (
        <div className="feedback-list">
          {feedbacks.map(({ id, name, feedback, response }) => (
            <div key={id} className="feedback-card">
              <div className="feedback-header">{name}</div>
              <div className="feedback-text">"{feedback}"</div>
              <textarea
                className="response-box"
                placeholder="Write your response..."
                value={response}
                onChange={(e) => handleResponseChange(id, e.target.value)}
              />
              <button
                className="submit-response-btn"
                onClick={() => handleResponseSubmit(id)}
                disabled={!response.trim()}
                title={!response.trim() ? "Enter a response to enable" : ""}
              >
                Send Response
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Feedback;
