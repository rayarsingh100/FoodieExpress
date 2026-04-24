import { useEffect, useState } from "react";
import api from "../services/api";

const stepMap = {
  placed: 1,
  accepted: 2,
  preparing: 3,
  out_for_delivery: 4,
  delivered: 5,
};

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState(localStorage.getItem("lastOrderId") || "");
  const [status, setStatus] = useState("placed");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (orderId) {
      fetchStatus();
    }
  }, []);

  const fetchStatus = async () => {
    if (!orderId) return;

    try {
      const res = await api.get(`/order/${orderId}/status`);
      const currentStatus = res.data.status || "placed";
      setStatus(currentStatus);
      setMessage("Live status fetched from backend.");
    } catch (error) {
      console.error(error);
      setMessage("Error fetching order status. Check backend.");
    }
  };

  const simulateUpdate = async (newStatus) => {
    if (!orderId) {
      alert("Enter order ID first");
      return;
    }

    try {
      await api.patch(`/order/${orderId}/status`, {
        status: newStatus,
      });
      setStatus(newStatus);
      setMessage(`Order status updated to ${newStatus}`);
    } catch (error) {
      setMessage("Could not update status.");
    }
  };

  const currentStep = stepMap[status] || 1;

  return (
    <div className="container section">
      <h1>Track Your Order</h1>

      <div className="card track-box">
        <div className="track-input-row">
          <input
            type="text"
            placeholder="Enter Order ID"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />
          <button className="primary-btn" onClick={fetchStatus}>
            Track
          </button>
        </div>

        <p className="muted">Current Status: <strong>{status}</strong></p>
        {message && <p>{message}</p>}

        <div className="timeline">
          {["placed", "accepted", "preparing", "out_for_delivery", "delivered"].map(
            (step, index) => (
              <div
                key={step}
                className={`timeline-step ${currentStep >= index + 1 ? "done" : ""}`}
              >
                <div className="circle">{index + 1}</div>
                <span>{step.replaceAll("_", " ")}</span>
              </div>
            )
          )}
        </div>

        <div className="status-actions">
          <button onClick={() => simulateUpdate("accepted")}>Accepted</button>
          <button onClick={() => simulateUpdate("preparing")}>Preparing</button>
          <button onClick={() => simulateUpdate("out_for_delivery")}>
            Out for Delivery
          </button>
          <button onClick={() => simulateUpdate("delivered")}>Delivered</button>
        </div>
      </div>
    </div>
  );
}