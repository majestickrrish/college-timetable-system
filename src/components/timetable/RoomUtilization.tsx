"use client";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic"; // Fixed: was "next/dynamics"

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function RoomUtilization() {
  const options: ApexOptions = {
    chart: {
      type: "donut",
      height: 300,
    },
    colors: ["#EF4444", "#10B981"],
    labels: ["Lecture halls", "Labs"],
    legend: {
      position: "right",
      offsetY: 50,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    responsive: [{
      breakpoint: 480,
      options: {
        legend: {
          position: "bottom",
        },
      },
    }],
  };

  const series = [65, 35];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-6">
        Room Utilisation
      </h3>
      
      <ReactApexChart options={options} series={series} type="donut" height={250} />
    </div>
  );
}
