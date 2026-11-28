
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getTicketById,
  updateTicket,
} from "../services/ticketService";

const EditTicket = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // FORM STATE
  const [ticket, setTicket] = useState(null);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Low");
  const [description, setDescription] = useState("");

  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // FETCH EXISTING TICKET
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        setLoading(true);
        setSaveError("");

        const result = await getTicketById(id);
        const existingTicket = result.data;

        setTicket(existingTicket);
        setSubject(existingTicket.subject || "");
        setCategory(existingTicket.category || "");
        setPriority(existingTicket.priority || "Low");
        setDescription(existingTicket.description || "");
      } catch (error) {
        setSaveError(
          error.response?.data?.message ||
            "Unable to load ticket."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  // HANDLE TICKET UPDATE
  const handleUpdate = async (e) => {
    e.preventDefault();

    const trimmedSubject = subject.trim();
    const trimmedDescription = description.trim();

    const newErrors = {};

    if (trimmedSubject.length < 5) {
      newErrors.subject =
        "Subject must contain at least 5 characters.";
    } else if (trimmedSubject.length > 100) {
      newErrors.subject =
        "Subject cannot exceed 100 characters.";
    }

    if (trimmedDescription.length < 10) {
      newErrors.description =
        "Description must contain at least 10 characters.";
    } else if (trimmedDescription.length > 1000) {
      newErrors.description =
        "Description cannot exceed 1000 characters.";
    }

    if (!category) {
      newErrors.category = "Please select a category.";
    }

    setErrors(newErrors);
    setSaveError("");

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setSaving(true);

      const updatedData = {
        subject: trimmedSubject,
        category,
        priority,
        description: trimmedDescription,
      };

      await updateTicket(ticket._id, updatedData);

      navigate(`/ticket/${ticket._id}`);
    } catch (error) {
      setSaveError(
        error.response?.data?.message ||
          "Unable to update ticket. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <main className="min-h-screen bg-background px-6 py-10">
        <p className="text-text-muted">Loading ticket...</p>
      </main>
    );
  }

  // NOT FOUND STATE
  if (!ticket) {
    return (
      <main className="min-h-screen bg-background px-6 py-10">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-bold text-primary">
            Ticket Not Found
          </h1>

          <p className="mt-3 text-red-500">{saveError}</p>

          <Link
            to="/dashboard"
            className="mt-4 inline-block text-primary hover:underline"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-2xl">

        {/* PAGE HEADER */}
        <h1 className="text-3xl font-bold text-primary">
          Edit Ticket
        </h1>

        <p className="mt-2 text-text-muted">
          Update your ticket information.
        </p>

        {/* EDIT TICKET FORM */}
        <form
          onSubmit={handleUpdate}
          className="mt-8 space-y-6 rounded-lg border border-border bg-white p-6"
        >

          {/* SUBJECT */}
          <div>
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-text-main"
            >
              Subject
            </label>

            <input
              id="subject"
              type="text"
              required
              minLength={5}
              maxLength={100}
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  subject: "",
                }));
              }}
              className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            />

            {errors.subject && (
              <p className="mt-1 text-sm text-red-500">
                {errors.subject}
              </p>
            )}
          </div>

          {/* CATEGORY */}
          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-text-main"
            >
              Category
            </label>

            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            >
              <option value="">Select category</option>
              <option value="Technical Support">Technical Support</option>
              <option value="Billing">Billing</option>
              <option value="Account Issues">Account Issues</option>
              <option value="Other">Other</option>
            </select>

            {errors.category && (
              <p className="mt-1 text-sm text-red-500">
                {errors.category}
              </p>
            )}
          </div>

          {/* PRIORITY */}
          <div>
            <label
              htmlFor="priority"
              className="mb-2 block text-sm font-medium text-text-main"
            >
              Priority
            </label>

            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-text-main"
            >
              Description
            </label>

            <textarea
              id="description"
              rows="5"
              required
              minLength={10}
              maxLength={1000}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  description: "",
                }));
              }}
              className="w-full resize-none rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            />

            {errors.description && (
              <p className="mt-1 text-sm text-red-500">
                {errors.description}
              </p>
            )}
          </div>

          {/* SAVE ERROR */}
          {saveError && (
            <p role="alert" className="text-sm text-red-500">
              {saveError}
            </p>
          )}

          {/* FORM ACTIONS */}
          <div className="flex justify-end gap-4">
            <Link
              to={`/ticket/${id}`}
              className="rounded-md border border-border px-5 py-3 text-text-main hover:bg-background"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default EditTicket;
