import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Target, CheckCircle, Flame } from "lucide-react";
import { getDashboardApi } from "../api/dashboardApi";

const COLORS = ["#315f9d", "#6ea8ff", "#22c55e", "#f59e0b", "#ef4444"];

const Dashboard = () => {
  const [data, setData] = useState({
    totalHabits: 0,
    completedToday: 0,
    totalStreak: 0,
    workTypeStats: [],
  });

  const fetchDashboard = async () => {
    try {
      const res = await getDashboardApi();
      setData(res.data.data);
    } catch (error) {
      console.log(error.response?.data?.message || "Dashboard load failed");
    }
  };

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 5000);
    return () => clearInterval(interval);
  }, []);

  const cards = [
    { title: "Total Habits", value: data.totalHabits, icon: Target },
    { title: "Completed Today", value: data.completedToday, icon: CheckCircle },
    { title: "Total Streak", value: data.totalStreak, icon: Flame },
  ];

  return (
    <div>
      <section className="dashboard-hero">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <span className="eyebrow">Realtime dashboard</span>
          <h1>Your habit performance</h1>
          <p>Live habit progress updated every 5 seconds.</p>
        </motion.div>
      </section>

      <div className="stats-grid">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              className="stats-card"
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
            >
              <Icon />
              <h3>{card.title}</h3>
              <h2>{card.value}</h2>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="chart-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>Work Type Habit Pie Chart</h2>

        {data.workTypeStats.length === 0 ? (
          <p>No habit data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={360}>
            <PieChart>
              <Pie
                data={data.workTypeStats}
                dataKey="habits"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={120}
                innerRadius={65}
                paddingAngle={4}
                label
              >
                {data.workTypeStats.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;