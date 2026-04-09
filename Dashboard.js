import { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function Dashboard() {

  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    borrowed: 0
  });

  useEffect(() => {
    axios.get("http://localhost:8081/api/items/stats", {
      withCredentials: true
    }).then(res => setStats(res.data));
  }, []);

  const barData = {
    labels: ["Total", "Available", "Borrowed"],
    datasets: [{
      label: "Items",
      data: [stats.total, stats.available, stats.borrowed],
      backgroundColor: ["#6366f1", "#22c55e", "#ef4444"]
    }]
  };

  const pieData = {
    labels: ["Available", "Borrowed"],
    datasets: [{
      data: [stats.available, stats.borrowed],
      backgroundColor: ["#22c55e", "#ef4444"]
    }]
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="card-row">
        <div className="card">Total: {stats.total}</div>
        <div className="card">Available: {stats.available}</div>
        <div className="card">Borrowed: {stats.borrowed}</div>
      </div>

      <div className="charts">
        <div className="chart-box">
          <Bar data={barData} />
        </div>

        <div className="chart-box">
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;