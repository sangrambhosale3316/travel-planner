import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ExploreDestination from "./components/ExploreDestination";
import PlanTrip from "./components/PlanTrip";
import LoginSignup from "./components/LoginSignup";
import Home from "./components/Home";
import Destination from "./components/Destination";
import FlightResults from "./components/FlightResults";
import ItineraryPlanner from "./components/ItineraryPlanner";
import FlightSearch from "./components/FlightSearch";
import AddDestination from "./components/AddDestination";
import AddFlight from "./components/AddFlight";
import ConfirmFlightBooking from "./components/ConfirmFlightBooking";
import PaymentPage from "./components/PaymentPage";
import HotelSearch from "./components/HotelSearch";
import HotelResults from "./components/HotelResults";
import HotelConfirm from "./components/HotelConfirm";
import AddHotel from "./components/AddHotel";
import ExpenseTracker from "./components/ExpenseTracker";
import BudgetList from "./components/BudgetList";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/plan-trip" element={<PlanTrip />} />
        <Route path="/explore-destination" element={<ExploreDestination />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/" element={<Home />} />
        <Route path="/destination/:id" element={<Destination />} />
        <Route path="/flight-results" element={<FlightResults />} />
        <Route path="/itinerary" element={<ItineraryPlanner />} />
        <Route path="/flight-search" element={<FlightSearch />} />
        <Route path="/add-destination" element={<AddDestination />} />
        <Route path="/add-flight" element={<AddFlight />} />
        <Route path="/confirm-booking" element={<ConfirmFlightBooking />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/hotel" element={<HotelSearch />} />
        <Route path="/hotel-results" element={<HotelResults />} />
        <Route path="/hotel-confirm" element={<HotelConfirm />} />
        <Route path="/add-hotel" element={<AddHotel />} />
        <Route path="/expense-tracker" element={<ExpenseTracker />} />
        <Route path="/budgets" element={<BudgetList />} />

        {/* Add other routes as needed */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
