import "./Layout.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function Layout() {
  const { isLoggedIn } = useAuth();
  console.log(isLoggedIn);

  return (
    <div className="layout-container">
      <Header />

      {isLoggedIn && <Navbar />}

      <main className="layout-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;