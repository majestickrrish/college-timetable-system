"use client";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

interface HealthMetric {
  label: string;
  value: number;
  color: string;
}

const healthMetrics: HealthMetric[] = [
  { label: "Schedule Conflicts", value: 5, color: "#EF4444" },
  { label: "Room Utilization", value: 85, color: "#10B981" },
  { label: "Faculty Workload", value: 78, color: "#3B82F6" },
  { label: "Time Optimization", value: 92, color: "#8B5CF6" }
];

export default function TimetableHealth() {
  const series = healthMetrics.map(metric => metric.value);
  
  const options: ApexOptions = {
    chart: {
      type: "radialBar",
      height: 300,
    },
    colors: healthMetrics.map(metric => metric.color),
    plotOptions: {
      radialBar: {
        dataLabels: {
          name: {
            fontSize: "14px",
            fontWeight: 600,
            color: "#374151",
          },
          value: {
            fontSize: "16px",
            fontWeight: 700,
            color: "#1F2937",
          },
          total: {
            show: true,
            label: "Health Score",
            formatter: () => "85%"
          }
        },
        hollow: {
          size: "60%"
        }
      }
    },
    labels: healthMetrics.map(metric => metric.label),
    legend: {
      show: true,
      position: "bottom",
      fontSize: "12px",
      labels: {
        colors: ["#6B7280"]
      }
    }
  };

  const overallHealth = Math.round(
    healthMetrics.reduce((sum, metric) => sum + metric.value, 0) / healthMetrics.length
  );

  const getHealthStatus = (score: number) => {
    if (score >= 80) return { text: "Excellent", color: "text-green-600" };
    if (score >= 60) return { text: "Good", color: "text-blue-600" };
    if (score >= 40) return { text: "Fair", color: "text-yellow-600" };
    return { text: "Poor", color: "text-red-600" };
  };

  const healthStatus = getHealthStatus(overallHealth);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Overall Timetable Health
        </h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">Status:</span>
          <span className={`text-sm font-medium ${healthStatus.color}`}>
            {healthStatus.text}
          </span>
        </div>
      </div>

      <div className="relative">
        <ReactApexChart
          options={options}
          series={series}
          type="radialBar"
          height={250}
        />
      </div>

      {/* Health Indicators */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {healthMetrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: metric.color }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {metric.label}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-800 dark:text-white/90">
              {metric.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
