import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

export default function MainLayout() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "80px" }}>
        <Outlet /> {/* Home, Services, etc., will render here */}
      </main>

      <Footer />
    </>
  );
}
