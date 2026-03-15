import express from "express"
import { pool } from "../db.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

const router = express.Router()

router.post("/register", async (req, res) => {
  const { email, password, role } = req.body

  const exist = await pool.query(
    "SELECT id FROM users WHERE email=$1",
    [email]
  )

  if (exist.rows.length) {
    return res.status(400).json({ message: "Email already exists" })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const result = await pool.query(
    "INSERT INTO users(email, password, role) VALUES($1,$2,$3) RETURNING id,email,role",
    [email, hashedPassword, role || "user"]
  )

  res.status(201).json(result.rows[0])
})

router.post("/login", async (req, res) => {
  const { email, password } = req.body

  const result = await pool.query(
    "SELECT id, email, password, role FROM users WHERE email=$1",
    [email]
  )

  if (result.rows.length === 0) {
    return res.status(400).json({ message: "User not found" })
  }

  const user = result.rows[0]

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) {
    return res.status(401).json({ message: "Wrong password" })
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  )

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  })
})

export default router