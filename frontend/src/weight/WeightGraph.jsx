import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../config";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function WeightGraph() {
  const [weights, setWeights] = useState([]);

  useEffect(() => {
    const fetchWeights = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/get-weight`, {
          withCredentials: true,
        });
        setWeights(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchWeights();
  }, []);


  // safety check
  if (!Array.isArray(weights) || weights.length === 0) {
    return (
      <div className="h-screen pt-24 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-white">Your Progress</h1>
            <Link to="/weight" className="text-gray-400 hover:text-white">Back</Link>
          </div>
          <div className="text-gray-400 text-center py-20 bg-gray-800/60 rounded-xl border border-gray-700">No data to display</div>
        </div>
      </div>
    );
  }

  // sort by date
  const sortedWeights = [...weights].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const data = {
    labels: sortedWeights.map(w =>
      new Date(w.date).toLocaleDateString("en-IN")
    ),
    datasets: [
      {
        label: "Weight",
        data: sortedWeights.map(w => w.weight),
        tension: 0.4,
        borderColor: "rgb(34, 211, 238)", // Cyan-400
        backgroundColor: "rgba(34, 211, 238, 0.5)",
        pointRadius: 5,
        pointBackgroundColor: "rgb(34, 211, 238)",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      x: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
      y: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
  };

  return (
    <div className="h-screen pt-24 px-4 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-y-auto">
      <div className="max-w-5xl mx-auto h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white">Your Progress</h1>
          <Link to="/weight" className="px-4 py-2 rounded-lg bg-gray-800 text-cyan-400 border border-cyan-500/20 hover:bg-gray-700 transition">Back to Log</Link>
        </div>

        <div className="flex-1 bg-gray-800/60 backdrop-blur rounded-xl border border-gray-700 p-4 sm:p-6 shadow-xl min-h-[400px]">
          <Line data={data} options={options} />
        </div>
      </div>
    </div>
  );
}
