
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createTicket } from "../services/ticketService";

const CreateTicket = () => {
  const navigate = useNavigate();

  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Low");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedSubject = subject.trim();
    const trimmedDescription = description.trim();

    const newErrors = {};

    if (trimmedSubject.length < 5) {
      newErrors.subject = "Subject must contain at least 5 characters.";
    } else if (trimmedSubject.length > 100) {
      newErrors.subject = "Subject cannot exceed 100 characters.";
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

    const ticketData = {
      subject: trimmedSubject,
      category,
      priority,
      description: trimmedDescription,
    };

    try {
      setLoading(true);

      await createTicket(ticketData);

      navigate("/dashboard");
    } catch (error) {
      setSaveError(
        error.response?.data?.message ||
          "Unable to create ticket. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-primary">
          Create a Ticket
        </h1>

        <p className="mt-2 text-text-muted">
          Describe your issue so our support team can help you.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-lg border border-border bg-white p-6"
        >
          {/* SUBJECT */}
          <div>
            <label htmlFor="subject" className="mb-2 block text-sm font-medium">
              Subject
            </label>

            <input
              id="subject"
              type="text"
              required
              minLength={5}
              maxLength={100}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter ticket subject"
              className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            />

            {errors.subject && (
              <p className="mt-1 text-sm text-red-500">{errors.subject}</p>
            )}
          </div>

          {/* CATEGORY */}
          <div>
            <label htmlFor="category" className="mb-2 block text-sm font-medium">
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
              <p className="mt-1 text-sm text-red-500">{errors.category}</p>
            )}
          </div>

          {/* PRIORITY */}
          <div>
            <label htmlFor="priority" className="mb-2 block text-sm font-medium">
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
              className="mb-2 block text-sm font-medium"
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
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your issue..."
              className="w-full resize-none rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            />

            {errors.description && (
              <p className="mt-1 text-sm text-red-500">
                {errors.description}
              </p>
            )}
          </div>

          {/* API ERROR */}
          {saveError && (
            <p className="text-sm text-red-500" role="alert">
              {saveError}
            </p>
          )}

          {/* ACTIONS */}
          <div className="flex justify-end gap-4">
            <Link
              to="/dashboard"
              className="rounded-md border border-border px-5 py-3 text-text-main hover:bg-background"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating..." : "Submit Ticket"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateTicket;
