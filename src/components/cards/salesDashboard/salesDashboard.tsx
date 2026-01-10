import Chart from "@/components/chart/chart";
import MetricsCards from "../metricsCards";
const SalesDashboard = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 px-6 pt-6 pb-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">
            Sales Overview
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Showing overview Jan 2022 - Sep 2022
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button className="cursor-pointer px-6 py-2.5 border border-gray-200 rounded-full text-sm text-gray-700 font-medium hover:bg-gray-50 transition-colors whitespace-nowrap">
            View Transactions
          </button>

          <div className="flex  items-center gap-3 justify-end">
            <button className="cursor-pointer px-4 py-2 text-xs text-gray-500 hover:text-gray-700 transition-colors">
              1 Week
            </button>
            <button className="cursor-pointerpx-4 py-2 text-xs text-gray-500 hover:text-gray-700 transition-colors">
              1 Month
            </button>
            <button className=" cursor-pointer px-4 py-2 text-xs text-gray-900 rounded-lg bg-gray-100 font-semibold">
              1 Year
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        <Chart />
        <MetricsCards />
      </div>
    </div>
  );
};


export default SalesDashboard;
