"use client";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function FacultyWorkload() {
  const options: ApexOptions = {
    colors: ["#3B82F6"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "line",
      height: 300,
      toolbar: { show: false },
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      title: { text: undefined },
      labels: {
        formatter: (val: number) => `${val}`,
      },
    },
    grid: {
      yaxis: { lines: { show: true } },
    },
    dataLabels: { enabled: false },
    markers: {
      size: 4,
      colors: ["#3B82F6"],
      strokeColors: "#fff",
      strokeWidth: 2,
    },
    annotations: {
      points: [{
        x: "May",
        y: 72,
        marker: {
          size: 6,
          fillColor: "#EF4444",
          strokeColor: "#fff",
        },
        label: {
          text: "72 task",
          offsetY: -10,
          style: {
            color: "#fff",
            background: "#EF4444",
          },
        },
      }],
    },
  };

  const series = [{
    name: "Faculty Tasks",
    data: [42, 35, 48, 65, 72, 58, 45],
  }];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Faculty Workload Distribution
          </h3>
          <div className="mt-2">
            <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
              6 Month
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">Tasks</span>
          <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
            Weekly
          </span>
        </div>
      </div>

      <ReactApexChart options={options} series={series} type="line" height={250} />
    </div>
  );
}
