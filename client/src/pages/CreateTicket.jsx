
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getTickets, saveTickets } from "../services/ticketStorage";

const CreateTicket = () => {
  const navigate = useNavigate();

  // FORM STATE
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("low");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");

  // HANDLE FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    // REMOVE EXTRA SPACES
    const trimmedSubject = subject.trim();
    const trimmedDescription = description.trim();

    // VALIDATE FORM DATA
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

    setErrors(newErrors);
    setSaveError("");

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // GENERATE TICKET DATA
    const now = new Date().toISOString();

    const newTicket = {
      id: `TKD-${Date.now()}`,
      subject: trimmedSubject,
      category,
      priority,
      description: trimmedDescription,
      status: "Open",
      createdAt: now,
      activity: [
        {
          id: Date.now(),
          type: "created",
          message: "Ticket created",
          date: now,
        },
      ],
    };

    // SAVE TICKET TO LOCAL STORAGE
    const existingTickets = getTickets();

    const isSaved = saveTickets([...existingTickets, newTicket]);

    if (!isSaved) {
      setSaveError("Unable to save ticket. Please try again.");
      return;
    }

    // REDIRECT TO DASHBOARD
    navigate("/dashboard");
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-2xl">

        {/* PAGE HEADER */}
        <h1 className="text-3xl font-bold text-primary">
          Create a Ticket
        </h1>

        <p className="mt-2 text-text-muted">
          Describe your issue so our support team can help you.
        </p>

        {/* TICKET FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-lg border border-border bg-white p-6"
        >

          {/* SUBJECT FIELD */}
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
              placeholder="Enter ticket subject"
              className={`w-full rounded-md border px-4 py-3 outline-none focus:border-primary ${
                errors.subject ? "border-red-500" : "border-border"
              }`}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "subject-error" : undefined
              }
            />

            {errors.subject && (
              <p
                id="subject-error"
                className="mt-1 text-sm text-red-500"
              >
                {errors.subject}
              </p>
            )}
          </div>

          {/* CATEGORY FIELD */}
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
              <option value="technical">Technical Support</option>
              <option value="billing">Billing</option>
              <option value="account">Account Issues</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* PRIORITY FIELD */}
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
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* DESCRIPTION FIELD */}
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
              placeholder="Describe your issue..."
              className={`w-full resize-none rounded-md border px-4 py-3 outline-none focus:border-primary ${
                errors.description ? "border-red-500" : "border-border"
              }`}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "description-error" : undefined
              }
            />

            {errors.description && (
              <p
                id="description-error"
                className="mt-1 text-sm text-red-500"
              >
                {errors.description}
              </p>
            )}
          </div>

          {/* STORAGE ERROR */}
          {saveError && (
            <p className="text-sm text-red-500" role="alert">
              {saveError}
            </p>
          )}

          {/* FORM ACTIONS */}
          <div className="flex justify-end gap-4">
            <Link
              to="/dashboard"
              className="rounded-md border border-border px-5 py-3 text-text-main hover:bg-background"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="rounded-md bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90"
            >
              Submit Ticket
            </button>
          </div>

        </form>
      </div>
    </main>
  );
};

export default CreateTicket;
