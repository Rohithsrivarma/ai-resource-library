import { useState, useEffect, useCallback } from "react";
import ResourceForm from "./components/ResourceForm.jsx";
import ResourceList from "./components/ResourceList.jsx";
import { fetchResources, createResource, updateResource, deleteResource } from "./api.js";

const CATEGORIES = ["All", "Tool", "Tutorial", "Article", "Paper", "Model", "Dataset", "Other"];

export default function App() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editingResource, setEditingResource] = useState(null);

  const loadResources = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchResources({
        category: category !== "All" ? category : undefined,
        search: search || undefined,
      });
      setResources(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    const timeout = setTimeout(loadResources, 300); // debounce search typing
    return () => clearTimeout(timeout);
  }, [loadResources]);

  async function handleSave(payload) {
    if (editingResource) {
      await updateResource(editingResource._id, payload);
      setEditingResource(null);
    } else {
      await createResource(payload);
    }
    await loadResources();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this resource?")) return;
    try {
      await deleteResource(id);
      await loadResources();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleFavorite(resource) {
    try {
      await updateResource(resource._id, { ...resource, isFavorite: !resource.isFavorite });
      await loadResources();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Resource Library</h1>
        <p>Save, tag, and organize AI tools, tutorials, and papers in one place.</p>
      </header>

      <main className="app-main">
        <ResourceForm
          editingResource={editingResource}
          onSave={handleSave}
          onCancel={() => setEditingResource(null)}
        />

        <section className="filters">
          <input
            type="text"
            placeholder="Search by title or tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </section>

        {error && <p className="form-error">{error}</p>}

        <ResourceList
          resources={resources}
          loading={loading}
          onEdit={setEditingResource}
          onDelete={handleDelete}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>
    </div>
  );
}
