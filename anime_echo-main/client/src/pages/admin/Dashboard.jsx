import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetPurchasedCoursesQuery } from "@/features/api/purchaseApi";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const { data, isSuccess, isError, isLoading } = useGetPurchasedCoursesQuery();

  if (isLoading)
    return <h1 className="text-white text-center mt-10">Loading...</h1>;
  if (isError)
    return (
      <h1 className="text-red-500 text-center mt-10">
        Failed to get purchased anime
      </h1>
    );

  const { purchasedCourse } = data || [];
  const courseData = purchasedCourse.map((course) => ({
    name: course.courseId.courseTitle,
    price: course.courseId.coursePrice,
  }));
  const totalRevenue = purchasedCourse.reduce(
    (acc, element) => acc + (element.amount || 0),
    0
  );
  const totalSales = purchasedCourse.length;

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <Card className="bg-gray-900 border border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-white">Total Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-500">{totalSales}</p>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-white">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-500">
              ₹{totalRevenue}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300 col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-white text-xl font-semibold">
               Prices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={courseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="name"
                  stroke="#9CA3AF"
                  angle={-30}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  formatter={(value, name) => [`₹${value}`, name]}
                  contentStyle={{ backgroundColor: "#1F1F1F", borderRadius: 4 }}
                  itemStyle={{ color: "#FBBF24" }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#FBBF24"
                  strokeWidth={3}
                  dot={{ stroke: "#FBBF24", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
