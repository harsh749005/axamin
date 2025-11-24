// import "./App.css";
import "./main.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignIn from "../src/auth/SignIn.jsx";
import SignUp from "../src/auth/SignUp.jsx";
import ChatInterface from "./Pages/Chat/ChatInterface.jsx";
import ProfilePage from "./Pages/Profile/ProfilePage.jsx";
import SettingsPage from "./Pages/Settings/SettingsPage.jsx";
import PrivateRoute from "./wrapper/PrivateRoute";
import Home from "./Pages/Home/Home"; // ← make sure you import Home
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Dashboard from "./Pages/Dashboard/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/chats"
          element={
            <PrivateRoute>
              <ChatInterface />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <SettingsPage />
            </PrivateRoute>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {/* Private route for Home */}
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
