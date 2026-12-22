
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  RefreshCw
} from "lucide-react";

import JobForm from "../components/JobForm";

import {
  getJobs,
  createJob,
  updateJob,
  deleteJob
} from "../services/jobService";

const getApiErrorMessage = (err) => {
  if (err?.response?.data?.message) {
    return err.response.data.message;
  }

  if (err?.message) {
    return err.message;
  }

  return "Something went wrong. Please try again.";
};

function Applications() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  const [successMessage, setSuccessMessage] = useState("");
  const [successTimeoutId, setSuccessTimeoutId] = useState(null);

  // Initial data loading
  useEffect(() => {
    let ignore = false;

    const loadApplications = async () => {
      try {
        const result = await getJobs();

        if (!ignore) {
          setJobs(result.data);
          setError("");
        }
      } catch (err) {
        console.error("Error fetching applications:", err);

        if (!ignore) {
          setError(getApiErrorMessage(err));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadApplications();

    return () => {
      ignore = true;
    };
  }, []);

  // Refresh applications
  const fetchJobs = async () => {
    try {
      setError("");
      const result = await getJobs();
      setJobs(result.data);
    } catch (err) {
      console.error("Error fetching applications:", err);
      setError(getApiErrorMessage(err));
    }
  };

  // Display success notification
  const showSuccessMessage = (message) => {
    clearTimeout(successTimeoutId);

    setSuccessMessage(message);

    const timeoutId = setTimeout(() => {
      setSuccessMessage("");
    }, 5000);

    setSuccessTimeoutId(timeoutId);
  };

  // Open add form
  const handleAdd = () => {
    setEditingJob(null);
    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (job) => {
    setEditingJob(job);
    setShowForm(true);
  };

  // Close form
  const handleClose = () => {
    setShowForm(false);
    setEditingJob(null);

    // Do not clear successMessage here.
    // The notification must remain visible after the modal closes.
  };

  // Create or update application
  const handleSubmit = async (formData) => {
    try {
      if (editingJob) {
        await updateJob(editingJob._id, formData);
        await fetchJobs();

        showSuccessMessage("Application updated successfully!");
      } else {
        await createJob(formData);
        await fetchJobs();

        showSuccessMessage("Application created successfully!");
      }
    } catch (err) {
      console.error("Error saving application:", err);
      setError(getApiErrorMessage(err));
      throw err;
    }
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await deleteJob(id);
      await fetchJobs();

      showSuccessMessage("Application deleted successfully!");
    } catch (err) {
      console.error("Error deleting application:", err);
      setError(getApiErrorMessage(err));
    }
  };

  // Search and filter
  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      job.company.toLowerCase().includes(searchText) ||
      job.position.toLowerCase().includes(searchText);

    const matchesStatus =
      filterStatus === "All" || job.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="dashboard-content">
        Loading applications...
      </div>
    );
  }

  return (
    <div className="dashboard-content">

      <div className="applications-heading">
        <div>
          <h1>Job Applications</h1>
          <p>Manage and track all your job applications.</p>
        </div>

        <button className="add-button" onClick={handleAdd}>
          <Plus size={18} />
          Add Application
        </button>
      </div>

      {successMessage && (
        <p className="success-message">{successMessage}</p>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

      <div className="applications-toolbar">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search company or position..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={filterStatus}
          onChange={(event) => setFilterStatus(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offered">Offered</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button
          className="refresh-button"
          onClick={fetchJobs}
          title="Refresh applications"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="table-section">
        <div className="section-heading">
          <h2>All Applications</h2>
          <span>{filteredJobs.length} Results</span>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="empty-message">
            <p>No applications found.</p>
            <p>
              Try changing your search or add a new application.
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Location</th>
                  <th>Date Applied</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job._id}>
                    <td>{job.company}</td>
                    <td>{job.position}</td>
                    <td>{job.location || "Not specified"}</td>

                    <td>
                      {job.applicationDate
                        ? new Date(job.applicationDate).toLocaleDateString()
                        : "Not specified"}
                    </td>

                    <td>
                      <span className={`status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(job)}
                          title="Edit application"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(job._id)}
                          title="Delete application"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <JobForm
          key={editingJob?._id || "new"}
          onSubmit={handleSubmit}
          onClose={handleClose}
          editingJob={editingJob}
        />
      )}
    </div>
  );
}

export default Applications;
