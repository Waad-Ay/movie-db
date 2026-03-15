import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Review from "../components/Review";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editComment, setEditComment] = useState("");
  const [editRating, setEditRating] = useState(5);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:3000/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch(() => setMovie(null));
  }, [id]);

  function loadReviews() {
    fetch(`http://localhost:3000/api/reviews/movie/${id}`)
      .then((res) => res.json())
      .then((data) =>
        setReviews(Array.isArray(data) ? data : data?.rows || [])
      )
      .catch(() => setReviews([]));
  }

  useEffect(() => {
    loadReviews();
  }, [id]);

  async function handleAddReview(e) {
    e.preventDefault();
    setError("");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a comment");
      return;
    }

    const res = await fetch("http://localhost:3000/api/reviews", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        movie_id: Number(id),
        comment: comment.trim(),
        rating: Number(rating),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data?.message || "Failed to add review");
      return;
    }

    setComment("");
    setRating(5);
    loadReviews();
  }

  async function handleDeleteReview(reviewId) {
    if (!token) {
      navigate("/login");
      return;
    }

    const res = await fetch(`http://localhost:3000/api/reviews/${reviewId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setOpenMenuId(null);
      loadReviews();
    }
  }

  function canManage(review) {
    if (!user) return false;
    return user.role === "admin" || user.id === review.user_id;
  }

  function toggleMenu(reviewId) {
    setOpenMenuId((prev) => (prev === reviewId ? null : reviewId));
  }

  function startEdit(review) {
    setEditingReviewId(review.id);
    setEditComment(review.comment);
    setEditRating(review.rating);
    setOpenMenuId(null);
  }

  function cancelEdit() {
    setEditingReviewId(null);
    setEditComment("");
    setEditRating(5);
  }

  async function handleUpdateReview(reviewId) {
    if (!token) {
      navigate("/login");
      return;
    }

    const res = await fetch(`http://localhost:3000/api/reviews/${reviewId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        comment: editComment.trim(),
        rating: Number(editRating),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data?.message || "Failed to update review");
      return;
    }

    setEditingReviewId(null);
    setEditComment("");
    setEditRating(5);
    loadReviews();
  }

  return (
    <div className="layout">
      <Header />

      <main className="main">
        {!movie ? (
          <p>Loading...</p>
        ) : (
          <div className="details">
            <img
              className="details-img"
              src={`/images/${movie.id}.jpg`}
              alt={movie.title}
            />

            <div className="details-info">
              <h2 className="details-title">{movie.title}</h2>
              <p className="details-desc">{movie.description}</p>

              <div className="details-meta">
                <div className="meta-item">
                  <span className="meta-label">Rating</span>
                  <span className="meta-value">{movie.rating}/5</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label">Category</span>
                  <span className="meta-value">{movie.category}</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label">Year</span>
                  <span className="meta-value">{movie.year}</span>
                </div>
              </div>

              <h3 className="rev-title">Add Review</h3>

              <form className="review-form" onSubmit={handleAddReview}>
                <textarea
                  className="review-input"
                  placeholder="Write your comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />

                <div className="stars-picker">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={star <= rating ? "star active" : "star"}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {error ? <p className="error">{error}</p> : null}

                <button className="btn btn-primary" type="submit">
                  Add Review
                </button>
              </form>

              <h3 className="rev-title">Reviews</h3>

              {reviews.length === 0 ? (
                <p className="muted">No reviews yet.</p>
              ) : (
                reviews.map((r) => {
                  const name = r.username || `User ${r.user_id || ""}`;

                  return (
                    <div key={r.id} className="review-wrapper">
                      <div className="review-row">
                        <div className="review-content-box">
                          {editingReviewId === r.id ? (
                            <div className="edit-review-box">
                              <textarea
                                className="review-input"
                                value={editComment}
                                onChange={(e) => setEditComment(e.target.value)}
                              />

                              <div className="stars-picker">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <span
                                    key={star}
                                    className={star <= editRating ? "star active" : "star"}
                                    onClick={() => setEditRating(star)}
                                  >
                                    ★
                                  </span>
                                ))}
                              </div>

                              <div className="edit-actions">
                                <button
                                  className="btn btn-primary"
                                  type="button"
                                  onClick={() => handleUpdateReview(r.id)}
                                >
                                  Save
                                </button>

                                <button
                                  className="btn"
                                  type="button"
                                  onClick={cancelEdit}
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <Review
                              author={name}
                              content={r.comment}
                              rating={r.rating}
                            />
                          )}
                        </div>

                        {canManage(r) && editingReviewId !== r.id && (
                          <div className="review-menu">
                            <button
                              type="button"
                              className="menu-btn"
                              onClick={() => toggleMenu(r.id)}
                            >
                              ⋮
                            </button>

                            {openMenuId === r.id && (
                              <div className="menu-dropdown">
                                <button
                                  type="button"
                                  onClick={() => startEdit(r)}
                                >
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteReview(r.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MovieDetails;