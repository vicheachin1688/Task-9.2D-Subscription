import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Plans from "./pages/Plans";
import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";
import Post from "./pages/Post";

function App() {
  return (
    <>
      <Header />
      <div style={{ padding: 16 }}>
        <Routes>
          <Route path="/" element={<h1>DEV@Deakin – Task 9.2D</h1>} />
        <Route path="/plans" element={<Plans />} />
          <Route path="/plans/payment" element={<Payment />} />
          <Route path="/plans/success" element={<PaymentSuccess />} />
          <Route path="/post" element={<Post />} />
        </Routes>
      </div>
    </>
  );
}
export default App;
