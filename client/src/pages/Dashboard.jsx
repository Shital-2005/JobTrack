
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Clock,
  Trophy,
  XCircle
} from "lucide-react";

import { getJobs } from "../services/jobService";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const result = await getJobs();
        setJobs(result.data);
      } catch (err) {
  console.error("Error fetching jobs:", err);
  setError("Unable to load applications. Check your backend.");
} finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const stats = [
    {
      title: "Total Applications",
      value: jobs.length,
      icon: BriefcaseBusiness,
      color: "blue"
    },
    {
      title: "Applied",
      value: jobs.filter(job => job.status === "Applied").length,
      icon: Clock,
      color: "purple"
    },
    {
      title: "Interviews",
      value: jobs.filter(job => job.status === "Interview").length,
      icon: Trophy,
      color: "orange"
    },
    {
      title: "Offers",
      value: jobs.filter(job => job.status === "Offered").length,
      icon: XCircle,
      color: "green"
    }
  ];

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your job application tracker.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={22} />
              </div>

              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="table-section">
        <div className="section-heading">
          <h2>Recent Applications</h2>
          <span>{jobs.length} Applications</span>
        </div>

        {jobs.length === 0 ? (
          <p className="empty-message">
            No applications yet. Add your first job application!
          </p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {jobs.slice(0, 5).map(job => (
                  <tr key={job._id}>
                    <td>{job.company}</td>
                    <td>{job.position}</td>
                    <td>{job.location || "Not specified"}</td>
                    <td>
                      <span className={`status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
