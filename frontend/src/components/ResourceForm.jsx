import { useState, useEffect } from "react";

const CATEGORIES = ["Tool", "Tutorial", "Article", "Paper", "Model", "Dataset", "Other"];
const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];

const emptyForm = {
  title: "",
  url: "",
  category: "Tool",
  tags: "",
  difficulty: "Beginner",
  notes: "",
};

export default function ResourceForm({ editingResource, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingResource) {
      setForm({
        title: editingResource.title,
        url: editingResource.url,
        category: editingResource.category,
        tags: (editingResource.tags || []).join(", "),
        difficulty: editingResource.difficulty,
        notes: editingResource.notes || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingResource]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.title.trim() || !form.url.trim()) {
      setError("Title and URL are required.");
      return;
    }

    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      await onSave(payload);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="resource-form" onSubmit={handleSubmit}>
      <h2>{editingResource ? "Edit Resource" : "Add a Resource"}</h2>

      {error && <p className="form-error">{error}</p>}

      <label>
        Title *
        <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. LangChain Docs" />
      </label>

      <label>
        URL *
        <input name="url" value={form.url} onChange={handleChange} placeholder="https://..." />
      </label>

      <div className="form-row">
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Difficulty
          <select name="difficulty" value={form.difficulty} onChange={handleChange}>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Tags (comma-separated)
        <input name="tags" value={form.tags} onChange={handleChange} placeholder="llm, rag, prompting" />
      </label>

      <label>
        Notes
        <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Why this is useful..." />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingResource ? "Save Changes" : "Add Resource"}
        </button>
        {editingResource && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
