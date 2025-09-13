import React from "react";
import "./Dashboard.css";

const stats = {
  totalSubmitted: 1243,
  totalResolved: 983,
  totalPermanentResolved: 799,
  issuesByCategory: {
    Roads: 320,
    Water: 210,
    Lighting: 180,
    Sanitation: 150,
    Traffic: 120,
    Other: 263,
  },
  resolutionRates: {
    Pending: 20,
    InProgress: 42,
    Resolved: 38,
  },
  reportsOverTime: [50, 70, 60, 80, 65, 75, 90, 100, 85, 95, 110, 105],
  priorityDistribution: {
    High: 135,
    Medium: 480,
    Low: 628,
  },
  complaintTypesCount: {
    Genuine: 920,
    Fake: 223,
    Duplicate: 100,
  },
  reportSource: {
    MobileApp: 780,
    Website: 320,
    Phone: 143,
  },
  avgResolutionTimeDays: 12,
  avgResponseTimeHours: 4,
};

const percent = (val, total) => ((val / total) * 100).toFixed(1);

const Dashboard = ({ goBack }) => {
  const totalIssues = Object.values(stats.issuesByCategory).reduce((a, b) => a + b, 0);
  const totalPriority = Object.values(stats.priorityDistribution).reduce((a, b) => a + b, 0);
  const totalComplaintTypes = Object.values(stats.complaintTypesCount).reduce((a, b) => a + b, 0);
  const totalReportSource = Object.values(stats.reportSource).reduce((a, b) => a + b, 0);

  return (
    <div className="dashboard-wrapper-full">
      <button className="back-btn" onClick={goBack} style={{ marginBottom: "1.5rem" }}>
        ← Back
      </button>

      <h2>Comprehensive Admin Dashboard</h2>

      <section className="stats-summary-full">
        <div className="stat-card-large">
          <h3>{stats.totalSubmitted}</h3>
          <p>Total Reports Submitted</p>
        </div>
        <div className="stat-card-large">
          <h3>{stats.totalResolved}</h3>
          <p>Total Issues Resolved</p>
        </div>
        <div className="stat-card-large">
          <h3>{stats.totalPermanentResolved}</h3>
          <p>Permanently Resolved Issues</p>
        </div>
        <div className="stat-card-large">
          <h3>{stats.avgResolutionTimeDays} Days</h3>
          <p>Avg. Resolution Time</p>
        </div>
        <div className="stat-card-large">
          <h3>{stats.avgResponseTimeHours} Hours</h3>
          <p>Avg. Response Time</p>
        </div>
      </section>

      <section className="charts-container-full">

        {/* Pie: Issues by Category */}
        <div className="chart-card-full">
          <h4>Issues by Category</h4>
          <div className="pie-chart-full">
            {Object.entries(stats.issuesByCategory).map(([cat, val], i) => (
              <div
                key={cat}
                className="pie-slice-full"
                style={{
                  "--offset": `${(100 * Object.values(stats.issuesByCategory).slice(0, i).reduce((a,b) => a + b, 0)) / totalIssues}%`,
                  "--size": `${(val / totalIssues) * 100}%`,
                  "--color": `hsl(${i * 50}, 70%, 60%)`,
                }}
                title={`${cat}: ${val} (${percent(val, totalIssues)}%)`}
              />
            ))}
          </div>
          <ul className="legend-full">
            {Object.entries(stats.issuesByCategory).map(([cat], i) => (
              <li key={cat} style={{ color: `hsl(${i * 50}, 70%, 60%)` }}>{cat}</li>
            ))}
          </ul>
        </div>

        {/* Pie: Priority Distribution */}
        <div className="chart-card-full">
          <h4>Priority Distribution</h4>
          <div className="pie-chart-full">
            {Object.entries(stats.priorityDistribution).map(([cat, val], i) => (
              <div
                key={cat}
                className="pie-slice-full"
                style={{
                  "--offset": `${(100 * Object.values(stats.priorityDistribution).slice(0, i).reduce((a,b) => a + b, 0)) / totalPriority}%`,
                  "--size": `${(val / totalPriority) * 100}%`,
                  "--color": `hsl(${i * 120}, 70%, 60%)`,
                }}
                title={`${cat}: ${val} (${percent(val, totalPriority)}%)`}
              />
            ))}
          </div>
          <ul className="legend-full">
            {Object.entries(stats.priorityDistribution).map(([cat], i) => (
              <li key={cat} style={{ color: `hsl(${i * 120}, 70%, 60%)` }}>{cat}</li>
            ))}
          </ul>
        </div>

        {/* Pie: Report Source */}
        <div className="chart-card-full">
          <h4>Report Source</h4>
          <div className="pie-chart-full">
            {Object.entries(stats.reportSource).map(([cat, val], i) => (
              <div
                key={cat}
                className="pie-slice-full"
                style={{
                  "--offset": `${(100 * Object.values(stats.reportSource).slice(0, i).reduce((a,b) => a + b, 0)) / totalReportSource}%`,
                  "--size": `${(val / totalReportSource) * 100}%`,
                  "--color": `hsl(${i * 100}, 70%, 50%)`,
                }}
                title={`${cat}: ${val} (${percent(val, totalReportSource)}%)`}
              />
            ))}
          </div>
          <ul className="legend-full">
            {Object.entries(stats.reportSource).map(([cat], i) => (
              <li key={cat} style={{ color: `hsl(${i * 100}, 70%, 50%)` }}>{cat}</li>
            ))}
          </ul>
        </div>

        {/* Bar Chart: Resolution Status */}
        <div className="chart-card-full">
          <h4>Resolution Status (%)</h4>
          <div className="bar-chart-full">
            {Object.entries(stats.resolutionRates).map(([label, val]) => (
              <div key={label} className="bar-item-full">
                <p className="bar-label-full">{label}</p>
                <div className="bar-base-full">
                  <div className="bar-fill-full" style={{ width: `${val}%`, backgroundColor: `hsl(${val * 3.6}, 70%, 60%)` }} />
                </div>
                <p className="bar-percent-full">{val}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Line Chart: Reports Over Time */}
        <div className="chart-card-full">
          <h4>Reports Over Last 12 Months</h4>
          <div className="line-chart-full">
            {stats.reportsOverTime.map((val, i) => (
              <div key={i} className="line-point-full" style={{ height: `${(val / 120) * 100}%` }} title={`${val} reports`} />
            ))}
          </div>
        </div>

        {/* Bar Chart: Complaint Types Count */}
        <div className="chart-card-full">
          <h4>Complaint Types Count</h4>
          <div className="bar-chart-full">
            {Object.entries(stats.complaintTypesCount).map(([label, val]) => (
              <div key={label} className="bar-item-full">
                <p className="bar-label-full">{label}</p>
                <div className="bar-base-full">
                  <div className="bar-fill-full" style={{ width: `${(val / totalComplaintTypes) * 100}%`, backgroundColor: `hsl(${label.length * 40}, 70%, 55%)`}} />
                </div>
                <p className="bar-percent-full">{val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart: Monthly Resolution */}
        <div className="chart-card-full">
          <h4>Monthly Resolution Summary</h4>
          <div className="bar-chart-simple-full">
            {stats.reportsOverTime.map((val, i) => (
              <div key={i} className="bar-simple-full" style={{ height: `${(val / 120) * 100}%` }} title={`Month ${i + 1}: ${val}`} />
            ))}
          </div>
        </div>

        {/* Placeholder Chart */}
        <div className="chart-card-full">
          <h4>Pending Tasks & Insights</h4>
          <p>More charts and real-time KPI data can be integrated here.</p>
          <div className="insight-box">No major alerts</div>
        </div>

        {/* Placeholder Chart */}
        <div className="chart-card-full">
          <h4>User Engagement Trends</h4>
          <p>Track admin and user activity over time.</p>
          <div className="insight-box">Sample engagement graph placeholder</div>
        </div>

      </section>
    </div>
  );
};

export default Dashboard;
