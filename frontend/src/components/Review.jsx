function Review({ author, content, rating }) {

  const filled = Math.round(rating || 0)

  return (
    <div className="review-card">

      <div className="review-header">

        <div className="review-user">
          <div className="review-avatar">
            {author.charAt(0).toUpperCase()}
          </div>

          <span className="review-author">
            {author}
          </span>
        </div>

        <div className="review-stars">
          {[1,2,3,4,5].map((n)=>(
            <span
              key={n}
              className={n <= filled ? "star filled" : "star"}
            >
              ★
            </span>
          ))}
        </div>

      </div>

      <p className="review-text">
        {content}
      </p>

    </div>
  )
}

export default Review