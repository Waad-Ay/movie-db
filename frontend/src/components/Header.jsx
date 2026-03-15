import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Header() {

  const navigate = useNavigate()

  const token = localStorage.getItem("token")
  const user = JSON.parse(localStorage.getItem("user"))

  const [watchCount,setWatchCount] = useState(0)

  function handleLogout(){
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  useEffect(()=>{

    if(!token){
      setWatchCount(0)
      return
    }

    fetch("http://localhost:3000/api/watchlist",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    .then(res=>res.json())
    .then(data=>{
      setWatchCount(Array.isArray(data) ? data.length : 0)
    })
    .catch(()=>setWatchCount(0))

  },[token])

  return (

    <header className="topbar">

      <div className="container">

        <div className="topbar-inner">

          <Link to="/" className="brand">
            MovieVerse
          </Link>

          <div className="nav-actions">

            <nav className="nav-links">

              <Link className="nav-link" to="/">
                Home
              </Link>

              <Link className="nav-link" to="/login">
                Login
              </Link>

              <Link className="nav-link" to="/register">
                Register
              </Link>

              <Link className="nav-link" to="/?category=Action">
                Action
              </Link>

              <Link className="nav-link" to="/?category=Horror">
                Horror
              </Link>

              <Link className="nav-link" to="/watchlist">
                ❤ Watchlist ({watchCount})
              </Link>

              {user?.role === "admin" && (
                <Link className="nav-link" to="/admin">
                  Admin
                </Link>
              )}

            </nav>

            <button
              className="icon-btn"
              onClick={()=>navigate("/notifications")}
            >
              🔔
            </button>

            {token && (
              <button
                className="btn btn-primary"
                onClick={handleLogout}
              >
                Logout
              </button>
            )}

          </div>

        </div>

      </div>

    </header>

  )
}

export default Header