import { useNavigate } from "react-router-dom";

export default function Plans() {
  const nav = useNavigate();
  return (
    <div className="container">
      <h2 className="page-title">Choose your plan</h2>
      <div className="grid-2">
        <div className="card">
          <h3>Free</h3>
          <ul>
            <li>Read questions & articles</li>
            <li>Basic posting</li>
          </ul>
          <button className="btn" disabled>Current plan</button>
        </div>

        <div className="card">
          <h3>Premium</h3>
          <ul>
            <li>Custom banners/themes</li>
            <li>Content controls</li>
            <li>Analytics dashboard</li>
            <li>Priority support</li>
          </ul>
          <button className="btn btn-primary" onClick={() => nav("/plans/payment")}>
            Upgrade – $9.90/month
          </button>
        </div>
      </div>
    </div>
  );
}
