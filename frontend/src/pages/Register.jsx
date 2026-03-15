import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"

function Register() {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

  async function handleRegister(e) {
    e.preventDefault()
    setError("")

    const res = await fetch("http://localhost:3000/api/user/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username.trim(),
        email: email.trim(),
        password
      })
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data?.message || "Register failed")
      return
    }

    navigate("/login")
  }

  return (
    <div className="layout">

      <Header />

      <main className="login-page">

        <form className="login-card" onSubmit={handleRegister}>

          <h2>Register</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error ? <p className="error">{error}</p> : null}

          <button className="btn btn-primary" type="submit">
            Register
          </button>

          <p className="login-footer">
            Have an account? <Link to="/login">Login</Link>
          </p>

        </form>

      </main>

      <Footer />

    </div>
  )
}

export default Register