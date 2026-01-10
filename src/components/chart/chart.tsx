import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import ChartArrowRight from '@/assets/calenderArrowRight.svg'
import ChartArrowLeft from '@/assets/calenderArrowLeft.svg'
export default function Chart() {
  const salesData = [
    { month: "Jan", value1: 35, value2: 28, value3: 12 },
    { month: "Feb", value1: 8, value2: 28, value3: 10 },
    { month: "Mar", value1: 15, value2: 10, value3: 8 },
    { month: "Apr", value1: 12, value2: 25, value3: 5 },
    { month: "May", value1: 10, value2: 12, value3: 8 },
    { month: "Jun", value1: 50, value2: 38, value3: 5 },
    { month: "Jul", value1: 25, value2: 38, value3: 18 },
    { month: "Aug", value1: 25, value2: 22, value3: 18 },
    { month: "Sep", value1: 38, value2: 10, value3: 8 },
  ];

  return (
    <div className="pr-0 lg:pr-6 lg:border-r border-gray-200 relative">
      <button className="hidden cursor-pointer absolute left-0  top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white border border-gray-200 rounded-full lg:flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
        <img src={ChartArrowLeft} alt="Left Arrow" className="w-4 h-4 text-gray-600" />
      </button>

        <button className="hidden cursor-pointer absolute right-0 lg:-right-10 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white border border-gray-200 rounded-full lg:flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
        <img src={ChartArrowRight} alt="Right Arrow" className="w-4 h-4 text-gray-600" />
        </button>


      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={salesData} barGap={2}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e5e7eb"
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6b7280", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6b7280", fontSize: 12 }}
            tickFormatter={(value) => `${value}m`}
          />
          <Bar dataKey="value1" fill="#4545FE" radius={[4, 4, 0, 0]} />
          <Bar dataKey="value2" fill="#12B76A" radius={[4, 4, 0, 0]} />
          <Bar dataKey="value3" fill="#F04438" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}