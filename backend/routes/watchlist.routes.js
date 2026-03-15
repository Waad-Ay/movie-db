import express from "express"
import { pool } from "../db.js"
import { protect } from "../middleware/auth.middleware.js"
import allowed from "../middleware/role.middleware.js"

const router = express.Router()

router.get("/", protect, allowed("user", "admin"), async (req, res) => {
  const result = await pool.query(
    "SELECT w.movie_id, m.title, m.description, m.rating FROM watchlist w JOIN movies m ON m.id = w.movie_id WHERE w.user_id=$1 ORDER BY w.movie_id DESC",
    [req.user.id]
  )

  res.json(result.rows)
})

router.post("/", protect, allowed("user", "admin"), async (req, res) => {
  const { movie_id } = req.body

  const exist = await pool.query(
    "SELECT id FROM watchlist WHERE user_id=$1 AND movie_id=$2",
    [req.user.id, movie_id]
  )

  if (exist.rows.length) {
    return res.status(400).json({ message: "Already saved" })
  }

  const result = await pool.query(
    "INSERT INTO watchlist(user_id, movie_id) VALUES($1,$2) RETURNING *",
    [req.user.id, movie_id]
  )

  res.json(result.rows[0])
})

router.delete("/:movie_id", protect, allowed("user", "admin"), async (req, res) => {
  const { movie_id } = req.params

  await pool.query(
    "DELETE FROM watchlist WHERE movie_id=$1 AND user_id=$2",
    [movie_id, req.user.id]
  )

  res.json({ message: "Removed from watchlist" })
})

export default router