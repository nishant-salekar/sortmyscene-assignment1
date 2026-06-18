import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";

import Navbar from "./components/Navbar";

function AppLayout() {

  const location =
    useLocation();

  const hideNavbar =
    location.pathname ===
      "/login" ||
    location.pathname ===
      "/register";

  return (
    <>

      {!hideNavbar &&
        <Navbar />
      }

      <Routes>

        <Route
          path="/"
          element={
            <Navigate
              to="/events"
            />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/events"
          element={<Events />}
        />

        <Route
          path="/events/:id"
          element={
            <EventDetails />
          }
        />

      </Routes>

    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;