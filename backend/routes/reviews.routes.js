import express from "express"
import { pool } from "../db.js"
import { protect } from "../middleware/auth.middleware.js"
import allowed from "../middleware/role.middleware.js"

const router = express.Router()

router.get("/movie/:movieId", async (req, res) => {
  try {
    const { movieId } = req.params

    const result = await pool.query(
      "SELECT r.id, r.comment, r.rating, r.user_id, u.username FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.movie_id = $1 ORDER BY r.id DESC",
      [movieId]
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: "Failed to get reviews" })
  }
})

router.post("/", protect, allowed("user", "admin"), async (req, res) => {
  try {
    const { movie_id, comment, rating } = req.body

    if (!movie_id || !comment || !rating) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const result = await pool.query(
      "INSERT INTO reviews(user_id, movie_id, comment, rating) VALUES($1,$2,$3,$4) RETURNING *",
      [req.user.id, movie_id, comment, rating]
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: "Failed to add review" })
  }
})

router.put("/:id", protect, allowed("user", "admin"), async (req, res) => {
  try {
    const { id } = req.params
    const { comment, rating } = req.body

    if (!comment || !rating) {
      return res.status(400).json({ message: "All fields are required" })
    }

    let result

    if (req.user.role === "admin") {
      result = await pool.query(
        "UPDATE reviews SET comment=$1, rating=$2 WHERE id=$3 RETURNING *",
        [comment, rating, id]
      )
    } else {
      result = await pool.query(
        "UPDATE reviews SET comment=$1, rating=$2 WHERE id=$3 AND user_id=$4 RETURNING *",
        [comment, rating, id, req.user.id]
      )
    }

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Review not found" })
    }

    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: "Failed to update review" })
  }
})

router.delete("/:id", protect, allowed("user", "admin"), async (req, res) => {
  try {
    const { id } = req.params

    let result

    if (req.user.role === "admin") {
      result = await pool.query(
        "DELETE FROM reviews WHERE id=$1 RETURNING *",
        [id]
      )
    } else {
      result = await pool.query(
        "DELETE FROM reviews WHERE id=$1 AND user_id=$2 RETURNING *",
        [id, req.user.id]
      )
    }

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Review not found" })
    }

    res.json({ message: "Deleted" })
  } catch (error) {
    res.status(500).json({ message: "Failed to delete review" })
  }
})

export default router