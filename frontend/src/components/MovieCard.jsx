function MovieCard({ title, description, rating, image, saved, onToggleSave }) {
  const normalized = Math.max(0, Math.min(5, Number(rating || 0)));
  const filled = Math.round(normalized);

  return (
    <div className="card">
      <img className="poster" src={image} alt={title} />

      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>

        <div className="card-bottom">
          <div style={{ display: "flex", alignItems: "center" }}>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={`star ${n <= filled ? "filled" : ""}`}>
                  ★
                </span>
              ))}
            </div>
            <span className="rating-text">{normalized.toFixed(1)}/5</span>
          </div>

          <button
            className={`heart ${saved ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            aria-label="watchlist"
            title="Save"
          >
            ❤
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;