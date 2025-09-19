"use client";
import React from "react";

const recentLeaves = [
  {
    id: 1,
    date: "15-16 Feb 2025",
    reason: "Medical Emergency",
    status: "approved",
    duration: "2 days"
  },
  {
    id: 2,
    date: "10 Feb 2025",
    reason: "Personal Work",
    status: "pending",
    duration: "Half day"
  },
  {
    id: 3,
    date: "5 Feb 2025",
    reason: "Family Function",
    status: "rejected",
    duration: "1 day"
  },
  {
    id: 4,
    date: "28 Jan 2025",
    reason: "Conference Attendance",
    status: "approved",
    duration: "1 day"
  }
];

export default function RecentLeaves() {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/10 dark:text-green-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/10 dark:text-yellow-400";
      case "rejected":
        return "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/10 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/10 dark:text-gray-400";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Leaves</h3>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {recentLeaves.map((leave) => (
            <div key={leave.id} className="border border-gray-200 rounded-lg p-4 dark:border-gray-700">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <p className="font-medium text-sm text-gray-800 dark:text-white">
                    {leave.date}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {leave.duration}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-md border ${getStatusStyle(leave.status)}`}>
                  {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {leave.reason}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
