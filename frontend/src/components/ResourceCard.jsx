export default function ResourceCard({ resource, onEdit, onDelete, onToggleFavorite }) {
  return (
    <div className="resource-card">
      <div className="card-header">
        <span className={`badge badge-${resource.category.toLowerCase()}`}>{resource.category}</span>
        <button
          className={`favorite-btn ${resource.isFavorite ? "is-favorite" : ""}`}
          onClick={() => onToggleFavorite(resource)}
          title="Toggle favorite"
        >
          {resource.isFavorite ? "★" : "☆"}
        </button>
      </div>

      <h3>
        <a href={resource.url} target="_blank" rel="noopener noreferrer">
          {resource.title}
        </a>
      </h3>

      <p className="difficulty">Difficulty: {resource.difficulty}</p>

      {resource.tags?.length > 0 && (
        <div className="tags">
          {resource.tags.map((tag) => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      {resource.notes && <p className="notes">{resource.notes}</p>}

      <div className="card-actions">
        <button className="btn-small" onClick={() => onEdit(resource)}>Edit</button>
        <button className="btn-small btn-danger" onClick={() => onDelete(resource._id)}>Delete</button>
      </div>
    </div>
  );
}
