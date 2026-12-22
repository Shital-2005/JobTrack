
import { useState } from "react";
import { X } from "lucide-react";

const getInitialForm = (editingJob) => ({
  company: editingJob?.company || "",
  position: editingJob?.position || "",
  location: editingJob?.location || "",
  status: editingJob?.status || "Applied",
  applicationDate: editingJob?.applicationDate
    ? new Date(editingJob.applicationDate).toISOString().split("T")[0]
    : new Date().toISOString().split("T")[0],
  jobLink: editingJob?.jobLink || "",
  notes: editingJob?.notes || ""
});

// Extract a friendly message from an axios error response
const getApiErrorMessage = (err) => {
  if (err && err.response && err.response.data && err.response.data.message) {
    return err.response.data.message;
  }
  if (err && err.message) {
    return err.message;
  }
  return "Unable to save application. Please try again.";
};

function JobForm({ onSubmit, onClose, editingJob }) {
  const [formData, setFormData] = useState(() =>
    getInitialForm(editingJob)
  );

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error("Unable to save application:", error);
      setErrorMsg(getApiErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="job-form-modal">
        <div className="modal-heading">
          <div>
            <h2>{editingJob ? "Edit Application" : "Add Application"}</h2>
            <p>Enter your job application details.</p>
          </div>

          <button type="button" className="close-button" onClick={onClose}>
            <X size={21} />
          </button>
        </div>

        {errorMsg && <p className="form-error-message">{errorMsg}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Company Name *
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Google"
                required
              />
            </label>

            <label>
              Job Position *
              <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="e.g. Software Developer"
                required
              />
            </label>

            <label>
              Location
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Pune"
              />
            </label>

            <label>
              Application Status
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offered">Offered</option>
                <option value="Rejected">Rejected</option>
              </select>
            </label>

            <label>
              Application Date
              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
              />
            </label>

            <label>
              Job Link
              <input
                type="url"
                name="jobLink"
                value={formData.jobLink}
                onChange={handleChange}
                placeholder="https://example.com"
              />
            </label>
          </div>

          <label className="notes-field">
            Notes
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add interview details or other notes..."
              rows="3"
            />
          </label>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-button" disabled={saving}>
              {saving
                ? "Saving..."
                : editingJob
                  ? "Update Application"
                  : "Save Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default JobForm;
