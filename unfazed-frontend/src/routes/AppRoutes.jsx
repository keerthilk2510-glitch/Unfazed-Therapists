import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import Home from "../pages/Home.jsx";
import Specialties from "../pages/Specialties.jsx";
import Therapists from "../pages/Therapists.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import Faq from "../pages/Faq.jsx";
import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";
import Dashboard from "../pages/therapist/Dashboard.jsx";
import Clients from "../pages/therapist/Clients.jsx";
import Schedule from "../pages/therapist/Schedule.jsx";
import Notes from "../pages/therapist/Notes.jsx";
import Analytics from "../pages/therapist/Analytics.jsx";
import BookingPage from "../pages/client/BookingPage.jsx";
import ClientPortal from "../pages/client/ClientPortal.jsx";
import Payment from "../pages/client/Payment.jsx";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "specialties", element: <Specialties /> },
      { path: "therapists", element: <Therapists /> },
      { path: "about", element: <About /> },
      { path: "contact-us", element: <Contact /> },
      { path: "faq", element: <Faq /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "booking", element: <BookingPage /> },
      { path: "client-portal", element: <ClientPortal /> },
      { path: "payment", element: <Payment /> },
      {
        path: "therapist",
        children: [
          { index: true, element: <Dashboard /> },
          { path: "clients", element: <Clients /> },
          { path: "schedule", element: <Schedule /> },
          { path: "notes", element: <Notes /> },
          { path: "analytics", element: <Analytics /> }
        ]
      }
    ]
  }
]);

export default AppRoutes;