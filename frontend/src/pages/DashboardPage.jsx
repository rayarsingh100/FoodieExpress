import { useEffect, useState } from "react";
import api from "../services/api";

export default function DashboardPage() {
  const [data, setData] = useState({
    queueLength: 0,
    activeOrders: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/order/dashboard");
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container section">
      <h1>Order Dashboard</h1>

      <div className="dashboard-grid">
        <div className="card stat-card">
          <h3>Delivery Queue</h3>
          <p>{data.queueLength}</p>
        </div>

        <div className="card stat-card">
          <h3>Active Orders</h3>
          <p>{data.activeOrders}</p>
        </div>

        <div className="card stat-card">
          <h3>Total Orders</h3>
          <p>{data.totalOrders}</p>
        </div>
      </div>
    </div>
  );
}