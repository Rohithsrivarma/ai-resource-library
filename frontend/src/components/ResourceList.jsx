import ResourceCard from "./ResourceCard.jsx";

export default function ResourceList({ resources, loading, onEdit, onDelete, onToggleFavorite }) {
  if (loading) return <p className="status-text">Loading resources...</p>;
  if (resources.length === 0) return <p className="status-text">No resources yet. Add your first one above.</p>;

  return (
    <div className="resource-grid">
      {resources.map((resource) => (
        <ResourceCard
          key={resource._id}
          resource={resource}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
