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
import { Link, useParams } from "react-router-dom";
import { API_BASE_URL } from "../../config";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function ElogGraph() {
  const [logs, setLogs] = useState([]);
  const { planId, workoutId, exerciseId, setId } = useParams();

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/get/elog/${setId}`, {
          withCredentials: true,
        });
        setLogs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLogs();
  }, [setId]);


  // safety check
  if (!Array.isArray(logs) || logs.length === 0) {
    return (
      <div className="h-screen pt-24 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-white">Set Progress</h1>
            <Link to={`/plans/${planId}/workouts/${workoutId}/exercises/${exerciseId}/sets/${setId}/logs`} className="text-gray-400 hover:text-white">Back</Link>
          </div>
          <div className="text-gray-400 text-center py-20 bg-gray-800/60 rounded-xl border border-gray-700">No data to display</div>
        </div>
      </div>
    );
  }

  // sort by date
  const sortedLogs = [...logs].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const data = {
    labels: sortedLogs.map(w =>
      new Date(w.date).toLocaleDateString("en-IN")
    ),
    datasets: [
      {
        label: "Weight",
        data: sortedLogs.map(w => w.weight),
        tension: 0.4,
        borderColor: "rgb(34, 211, 238)", // Cyan-400
        backgroundColor: "rgba(34, 211, 238, 0.5)",
        pointRadius: 5,
        pointBackgroundColor: "rgb(34, 211, 238)",
        yAxisID: 'y',
      },
      {
        label: "Reps",
        data: sortedLogs.map(w => w.reps),
        tension: 0.4,
        borderColor: "rgb(192, 132, 252)", // Purple-400
        backgroundColor: "rgba(192, 132, 252, 0.5)",
        pointRadius: 5,
        pointBackgroundColor: "rgb(192, 132, 252)",
        yAxisID: 'y1',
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
        type: 'linear',
        display: true,
        position: 'left',
        ticks: { color: "rgb(34, 211, 238)" },
        grid: { color: "rgba(255,255,255,0.1)" },
        title: {
          display: true,
          text: 'Weight (kg)',
          color: "rgb(34, 211, 238)"
        }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        ticks: { color: "rgb(192, 132, 252)" },
        grid: {
          drawOnChartArea: false, // only want the grid lines for one axis to show up
        },
        title: {
          display: true,
          text: 'Reps',
          color: "rgb(192, 132, 252)"
        }
      },
    },
  };

  return (
    <div className="h-screen pt-24 px-4 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-y-auto">
      <div className="max-w-5xl mx-auto h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white">Set Progress</h1>
          <Link to={`/plans/${planId}/workouts/${workoutId}/exercises/${exerciseId}/sets/${setId}/logs`} className="px-4 py-2 rounded-lg bg-gray-800 text-cyan-400 border border-cyan-500/20 hover:bg-gray-700 transition">Back to Log</Link>
        </div>

        <div className="flex-1 bg-gray-800/60 backdrop-blur rounded-xl border border-gray-700 p-4 sm:p-6 shadow-xl min-h-[400px]">
          <Line data={data} options={options} />
        </div>
      </div>
    </div>
  );
}
