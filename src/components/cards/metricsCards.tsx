import TrendingUp from "@/assets/TrendingUp.svg";
import TrendingDown from "@/assets/TrendingDown.svg";
import TrendingDownSlightly from "@/assets/TrendingDownSlightly.svg";

export default function MetricsCards() {
  type TrendType = "up" | "down" | "down-slight";

  type Metric = {
    label: string;
    value: string;
    change: number;
    trend: TrendType;
    color: string;
  };

  const metrics: Metric[] = [
    {
      label: "Total Inflow",
      value: "₦120,000,000.00",
      change: 2.5,
      trend: "up",
      color: "text-blue-600",
    },
    {
      label: "MRR",
      value: "₦50,000,000.00",
      change: 2.5,
      trend: "up",
      color: "text-green-600",
    },
    {
      label: "Commission Revenue",
      value: "₦200,000,000.00",
      change: 0.5,
      trend: "down-slight",
      color: "text-green-600",
    },
    {
      label: "GMV",
      value: "₦100,000,000.00",
      change: 0.5,
      trend: "down",
      color: "text-red-600",
    },
  ];

  const trendConfig: Record<
    TrendType,
    {
      icon: string;
      bg: string;
      text: string;
      alt: string;
    }
  > = {
    up: {
      icon: TrendingUp,
      bg: "bg-green-100",
      text: "text-green-600",
      alt: "trending up",
    },
    down: {
      icon: TrendingDown,
      bg: "bg-red-100",
      text: "text-red-600",
      alt: "trending down",
    },
    "down-slight": {
      icon: TrendingDownSlightly,
      bg: "bg-yellow-100",
      text: "text-yellow-600",
      alt: "trending down slightly",
    },
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:pl-6">
      {metrics.map((metric, index) => {
        const trend = trendConfig[metric.trend];

        return (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col gap-3 min-w-0"
          >
            <div className={`text-xl sm:text-2xl lg:text-3xl font-bold ${metric.color} overflow-hidden text-ellipsis whitespace-nowrap`}>
              {metric.value}
            </div>

            <div className="flex items-center justify-between gap-2 min-w-0">
              <span className="text-xs sm:text-sm text-gray-600 truncate">
                {metric.label}
              </span>

              <div className={`flex items-center gap-1 text-xs sm:text-sm font-medium ${trend.text} shrink-0`}>
                <div className={`w-5 h-5 rounded-full  flex items-center justify-center`}>
                  <img src={trend.icon} alt={trend.alt} className="w-3 h-3" />
                </div>
                <span>{metric.change}%</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}