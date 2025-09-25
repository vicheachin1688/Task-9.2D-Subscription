import { useEffect, useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "../components/CheckoutForm";

const pk = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;
const stripePromise = pk ? loadStripe(pk) : null;

export default function Payment() {
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    fetch("/.netlify/functions/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 990, currency: "aud" })
    })
      .then((r) => r.json())
      .then((d) => setClientSecret(d.clientSecret || ""))
      .catch(() => setClientSecret(""));
  }, []);

  if (!pk) return <p className="container" style={{color:"crimson"}}>Missing publishable key (.env)</p>;
  if (!clientSecret) return <p className="container">Loading payment…</p>;

  return (
    <div className="container">
      <div className="card" style={{maxWidth:620, margin:"0 auto"}}>
        <h2 style={{marginTop:0}}>Premium – $9.90/month</h2>
        <Elements
          stripe={stripePromise}
          options={{
            clientSecret,
            appearance: {
              theme: "stripe",
              variables: {
                colorPrimary: "#4f46e5",
                colorBackground: "transparent",
                colorText: "#e7eaf3"
              }
            }
          }}
        >
          <CheckoutForm />
        </Elements>
      </div>
    </div>
  );
}
