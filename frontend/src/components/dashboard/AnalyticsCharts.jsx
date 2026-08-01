import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#134074', '#D4AF37', '#E63946', '#2A9D8F', '#F4A261', '#8DA9C4'];

const AnalyticsCharts = ({ categoryData, monthlyTrends }) => {
  const defaultMonthly = [
    { month: 'Jan', complaints: 42, resolved: 38 },
    { month: 'Feb', complaints: 58, resolved: 52 },
    { month: 'Mar', complaints: 65, resolved: 60 },
    { month: 'Apr', complaints: 48, resolved: 45 },
    { month: 'May', complaints: 72, resolved: 68 },
    { month: 'Jun', complaints: 89, resolved: 82 },
    { month: 'Jul', complaints: 64, resolved: 59 }
  ];

  const defaultCategory = [
    { name: 'Cleanliness', value: 38 },
    { name: 'Security', value: 24 },
    { name: 'Theft', value: 16 },
    { name: 'Harassment', value: 10 },
    { name: 'Food Quality', value: 12 }
  ];

  const mData = monthlyTrends || defaultMonthly;
  const cData = categoryData || defaultCategory;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
      {/* Monthly Bar Chart */}
      <div className="card">
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Monthly Complaint vs Resolution Trend</h3>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer>
            <BarChart data={mData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip />
              <Legend />
              <Bar dataKey="complaints" fill="#134074" name="Complaints Filed" radius={[4, 4, 0, 0]} />
              <Bar dataKey="resolved" fill="#2A9D8F" name="Resolved Cases" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Pie Chart */}
      <div className="card">
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Complaint Category Breakdown</h3>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={cData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {cData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
