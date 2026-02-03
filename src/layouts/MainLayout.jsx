import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { Outlet, useNavigate } from "react-router-dom"

function MainLayout() {
  const navigate = useNavigate();
  return (
    <div>
      <header>
        <Navbar />
      </header>
      <main>
        <div>
          <button onClick={() => navigate(-1)}>Prev</button>
          <button onClick={() => navigate(1)}>Next</button>
        </div>

        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout