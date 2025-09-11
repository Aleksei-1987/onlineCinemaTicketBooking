import Hall from "./pages/hall/Hall";
import s from "./Client.module.css";
import Index from "./pages/Index/Index";
import Payment from "./pages/payment/Payment";
import Ticket from "./pages/ticket/Ticket";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Admin from "../admin/Admin";

const Client = () => {
  return (
    <div className={s.wrapper}>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/hall" element={<Hall />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/ticket" element={<Ticket />} />
        </Routes>
      </Router>
    </div>
  );
};

export default Client;
