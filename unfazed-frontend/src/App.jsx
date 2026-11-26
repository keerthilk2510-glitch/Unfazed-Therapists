import { AuthProvider } from "./context/AuthContext.jsx";
import Navbar from "./components/common/Navbar.jsx";
import Footer from "./components/common/Footer.jsx";
import { Outlet } from "react-router-dom";

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </AuthProvider>
  );
}