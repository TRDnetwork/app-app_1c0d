import { useEffect, useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    newUsersToday: 0,
    totalProjects: 0,
    totalPrints: 0,
    messagesToday: 0,
  });

  const [activity, setActivity] = useState<any[]>([]);

  useEffect(() => {
    // Mock data fetch
    setStats({
      totalUsers: 124,
      newUsersToday: 3,
      totalProjects: 28,
      totalPrints: 42,
      messagesToday: 5,
    });

    setActivity([
      { action: 'Created', resource: 'Project', name: 'Neon Dreams', time: '2 min ago' },
      { action: 'Updated', resource: 'Print', name: 'Urban Pulse Poster', time: '15 min ago' },
      { action: 'Deleted', resource: 'Message', name: 'Spam bot', time: '1 hour ago' },
      { action: 'Created', resource: 'User', name: 'jane_doe', time: '3 hours ago' },
    ]);
  }, []);

  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Messages Received',
        data: [2, 5, 3, 7, 5, 8, 4],
        backgroundColor: 'rgba(157, 78, 221, 0.6)',
        borderColor: '#9d4edd',
        borderWidth: 1,
      },
    ],
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Print Sales',
        data: [12, 19, 15, 22, 28, 35],
        fill: false,
        backgroundColor: '#00c2ff',
        borderColor: '#00c2ff',
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-cyan-400">Dashboard Overview</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          { label: 'Total Users', value: stats.totalUsers },
          { label: 'New Users Today', value: stats.newUsersToday, highlight: true },
          { label: 'Total Projects', value: stats.totalProjects },
          { label: 'Total Prints', value: stats.totalPrints },
          { label: 'Messages Today', value: stats.messagesToday, highlight: true },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`p-6 rounded-xl border ${
              stat.highlight ? 'bg-purple-900/30 border-purple-700' : 'bg-slate-800 border-slate-700'
            }`}
          >
            <p className="text-slate-400 text-sm">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Weekly Messages</h3>
          <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Print Sales Trend</h3>
          <Line data={lineData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {activity.map((item, i) => (
            <div key={i} className="flex items-center justify-between text-sm border-b border-slate-700 pb-2">
              <span>
                <span className="font-medium">{item.action}</span> {item.resource} <span className="text-cyan-400">{item.name}</span>
              </span>
              <span className="text-slate-500">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}