
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTickets, saveTickets } from "../services/ticketStorage";

const EditTicket = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // GET EXISTING TICKET
  const tickets = getTickets();
  const ticket = tickets.find((item) => item.id === id);

  // FORM STATE
  const [subject, setSubject] = useState(ticket?.subject || "");
  const [category, setCategory] = useState(ticket?.category || "");
  const [priority, setPriority] = useState(ticket?.priority || "low");
  const [description, setDescription] = useState(ticket?.description || "");
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");

  // HANDLE TICKET UPDATE
  const handleUpdate = (e) => {
    e.preventDefault();

    const trimmedSubject = subject.trim();
    const trimmedDescription = description.trim();

    // VALIDATE FORM DATA
    const newErrors = {};

    if (trimmedSubject.length < 5) {
      newErrors.subject = "Subject must contain at least 5 characters.";
    } else if (trimmedSubject.length > 100) {
      newErrors.subject = "Subject cannot exceed 100 characters.";
    }

    if (trimmedDescription.length < 10) {
      newErrors.description = "Description must contain at least 10 characters.";
    } else if (trimmedDescription.length > 1000) {
      newErrors.description = "Description cannot exceed 1000 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // GENERATE UPDATED TICKET
    const now = new Date().toISOString();

    const updatedTicket = {
      ...ticket,
      subject: trimmedSubject,
      category,
      priority,
      description: trimmedDescription,
      activity: [
        ...(ticket.activity || []),
        {
          id: Date.now(),
          type: "updated",
          message: "Ticket details updated",
          date: now,
        },
      ],
    };

    // UPDATE TICKET
    const updatedTickets = tickets.map((item) =>
      item.id === id ? updatedTicket : item
    );

    // SAVE USING STORAGE HELPER
    const isSaved = saveTickets(updatedTickets);

    if (!isSaved) {
      setSaveError("Unable to update ticket. Please try again.");
      return;
    }

    // REDIRECT TO TICKET DETAILS
    navigate(`/ticket/${id}`);
  };

  // HANDLE TICKET NOT FOUND
  if (!ticket) {
    return (
      <main className="min-h-screen bg-background px-6 py-10">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-bold text-primary">
            Ticket Not Found
          </h1>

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
                setErrors((prev) => ({ ...prev, subject: "" }));
              }}
              className={`w-full rounded-md border px-4 py-3 outline-none focus:border-primary ${
                errors.subject ? "border-red-500" : "border-border"
              }`}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "subject-error" : undefined}
            />

            {errors.subject && (
              <p id="subject-error" className="mt-1 text-sm text-red-500">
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
                setErrors((prev) => ({ ...prev, description: "" }));
              }}
              className={`w-full resize-none rounded-md border px-4 py-3 outline-none focus:border-primary ${
                errors.description ? "border-red-500" : "border-border"
              }`}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "description-error" : undefined
              }
            />

            {errors.description && (
              <p id="description-error" className="mt-1 text-sm text-red-500">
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
              className="rounded-md bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default EditTicket;
