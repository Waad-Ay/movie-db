import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import authRoutes from "./routes/auth.routes.js"
import moviesRoutes from "./routes/movies.routes.js"
import reviewsRoutes from "./routes/reviews.routes.js"
import watchlistRoutes from "./routes/watchlist.routes.js"
import adminRoutes from "./routes/admin.routes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/user", authRoutes)
app.use("/api/movies", moviesRoutes)
app.use("/api/reviews", reviewsRoutes)
app.use("/api/watchlist", watchlistRoutes)
app.use("/api/admin", adminRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})