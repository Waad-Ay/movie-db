import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Admin() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    }
  }, []);

  return (
    <div className="layout">

      <Header />

      <main className="container">

        <h1>Admin Panel</h1>

        <p>Welcome Admin</p>

        <p>You can manage movies, users and reviews here.</p>

      </main>

      <Footer />

    </div>
  );
}

export default Admin;