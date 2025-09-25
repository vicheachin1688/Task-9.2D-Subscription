import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";

export default function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
      confirmParams: { return_url: window.location.origin + "/plans/success" }
    });

    if (error) setMsg(error.message || "Payment failed");
    else if (paymentIntent?.status === "succeeded") nav("/plans/success");
    else setMsg("Processing…");
    setLoading(false);
  };

  return (
    <form onSubmit={onSubmit}>
      <PaymentElement />
      <button disabled={!stripe || loading} style={{ marginTop: 12 }}>
        {loading ? "Processing…" : "Pay $9.90"}
      </button>
      {msg && <p style={{ marginTop: 8 }}>{msg}</p>}
    </form>
  );
}
