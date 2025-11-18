import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useGetSellerAnalyticsQuery } from "../../ReduxQuery/API/Analyticsapi";
import Footer from "../../Components/Admin/Footer";
import Loading from "../../Components/Loading";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

const Analytics = () => {
  const { data, isLoading, isError } = useGetSellerAnalyticsQuery();

  if (isLoading) return <Loading />;
  if (isError) return <p>Error loading analytics...</p>;

  const analyticsData = data;

  return (
    <div className="flex-1 min-h-screen flex flex-col justify-between bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="w-full p-4 md:p-10 space-y-8">
        <h2 className="text-2xl font-semibold text-gray-800">
          Analytics Dashboard
        </h2>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-medium text-gray-700">Total Users</h3>
            <p className="text-3xl font-bold text-blue-600">
              {analyticsData.totalUsers}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-medium text-gray-700">
              Coupon Applications
            </h3>
            <p className="text-3xl font-bold text-green-600">
              {analyticsData.totalCouponApplications}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-medium text-gray-700">Total Profit</h3>
            <p className="text-3xl font-bold text-orange-600">
              ₹{analyticsData.totalProfit.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Bar Chart - Profit by Coupon */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-medium text-gray-700 mb-4">
            Profit by Coupon
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.profitByCoupon}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="code" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="profit" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Earnings per User */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-medium text-gray-700 mb-4">
            Earnings Distribution by User
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.earningsPerUser}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="earnings"
                label={({ name, earnings }) => `${name}: ₹${earnings}`}
              >
                {analyticsData.earningsPerUser.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* User-Coupon Application Table */}
        <div className="bg-white p-6 rounded-xl shadow-lg overflow-x-auto">
          <h3 className="text-lg font-medium text-gray-700 mb-4">
            User Coupon Applications
          </h3>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Coupon Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Profit Generated
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {analyticsData.userApplications.map((app, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {app.userName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {app.couponCode}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ₹{app.profit.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Analytics;
