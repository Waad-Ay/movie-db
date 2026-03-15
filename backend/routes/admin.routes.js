import express from "express"
import { pool } from "../db.js"
import { protect } from "../middleware/auth.middleware.js"
import allowed from "../middleware/role.middleware.js"

const router = express.Router()

router.post("/", protect, allowed("admin"), async (req, res) => {
  const { title, year, description, category, rating } = req.body

  const result = await pool.query(
    "INSERT INTO movies(title, year, description, category, rating) VALUES($1,$2,$3,$4,$5) RETURNING *",
    [title, year, description, category, rating]
  )

  res.json(result.rows[0])
})

router.put("/:id", protect, allowed("admin"), async (req, res) => {
  const { id } = req.params
  const { title, year, description, category, rating } = req.body

  const result = await pool.query(
    "UPDATE movies SET title=$1, year=$2, description=$3, category=$4, rating=$5 WHERE id=$6 RETURNING *",
    [title, year, description, category, rating, id]
  )

  res.json(result.rows[0])
})

router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  const { id } = req.params

  await pool.query(
    "DELETE FROM movies WHERE id=$1",
    [id]
  )

  res.json({ message: "Deleted successfully" })
})

router.get("/users", protect, allowed("admin"), async (req, res) => {
  const result = await pool.query(
    "SELECT id, username, email, role FROM users ORDER BY id"
  )

  res.json(result.rows)
})

router.delete("/users/:id", protect, allowed("admin"), async (req, res) => {
  const { id } = req.params

  await pool.query(
    "DELETE FROM users WHERE id=$1",
    [id]
  )

  res.json({ message: "User deleted" })
})

router.get("/reviews", protect, allowed("admin"), async (req, res) => {
  const result = await pool.query(
    "SELECT r.id, r.comment, r.rating, u.username, m.title FROM reviews r JOIN users u ON u.id=r.user_id JOIN movies m ON m.id=r.movie_id ORDER BY r.id DESC"
  )

  res.json(result.rows)
})

router.delete("/reviews/:id", protect, allowed("admin"), async (req, res) => {
  const { id } = req.params

  await pool.query(
    "DELETE FROM reviews WHERE id=$1",
    [id]
  )

  res.json({ message: "Review deleted" })
})

export default router