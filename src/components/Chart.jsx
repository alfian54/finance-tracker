import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#0066cc", "#28a745", "#ff9800", "#e91e63"];

export default function FinanceChart({ entries }) {
  const typeData = Object.entries(
    entries.reduce((a, e) => {
      a[e.type] = (a[e.type] || 0) + e.amount;
      return a;
    }, {})
  ).map(([name, value]) => ({ name: name.toUpperCase(), value }));

  const monthlyData = entries.reduce((a, e) => {
    const month = new Date(e.date).toLocaleString("id-ID", {
      month: "short",
      year: "numeric",
    });
    a[month] = (a[month] || 0) + e.amount;
    return a;
  }, {});

  const lineData = Object.entries(monthlyData)
    .map(([name, value]) => ({ name, value }))
    .reverse();

  return (
    <div className="card">
      <h3>Portfolio</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={typeData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={70}
            label
          >
            {typeData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v) =>
              new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
              }).format(v)
            }
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      {lineData.length > 1 && (
        <>
          <h4>Growth</h4>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip
                formatter={(v) =>
                  new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                  }).format(v)
                }
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#0066cc"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </>
      )}
    </div>
  );
}
