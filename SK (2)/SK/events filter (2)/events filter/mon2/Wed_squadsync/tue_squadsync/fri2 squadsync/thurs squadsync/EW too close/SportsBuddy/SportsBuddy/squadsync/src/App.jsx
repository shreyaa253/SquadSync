
import axios from "axios";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ScrollToTop from "./components/ScrollToTop";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateProfile from "./pages/CreateProfile";
import Profile from "./pages/Profile";
import FindBuddy from "./pages/FindBuddy";
import Events from "./pages/Events";
import CreateEvent from "./pages/CreateEvent";
import Connect from "./pages/Connect";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";  
import ViewProfile from "./pages/ViewProfile";
import JoinEvent from "./pages/JoinEvent";
import CreateVenue from "./pages/CreateVenue";
import Venues from "./pages/Venues";
import ViewVenue from "./pages/ViewVenue";
import BookVenue from "./pages/BookVenue";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";



function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <ScrollToTop />
      <Routes>
        {/* ✅ Make Home default page */}
        <Route path="/" element={<Home />} />

        {/* Other routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/find-buddy" element={<FindBuddy />} />
        <Route path="/events" element={<Events />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile/:username" element={<ViewProfile />} />
        <Route path="/chat/:username" element={<Connect />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/join-event/:id" element={<JoinEvent />} />
        {/* <Route path="/join-event/:id" element={<JoinEvent />} /> */}
        <Route path="/create-venue" element={<CreateVenue />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/venue/:id" element={<ViewVenue />} />
        <Route path="/book/:id" element={<BookVenue />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsConditions />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;