"use client";
import React from "react";

const updates = [
  {
    id: 1,
    type: "canceled",
    message: "Statistics class canceled - Teacher on leave",
    time: "2 minutes ago",
    icon: "❌",
    color: "text-red-600"
  },
  {
    id: 2,
    type: "replacement",
    message: "Mathematics: Dr. Wilson replacing Prof. Johnson",
    time: "15 minutes ago", 
    icon: "🔄",
    color: "text-green-600"
  },
  {
    id: 3,
    type: "room_change",
    message: "Chemistry class moved from C-301 to C-302",
    time: "1 hour ago",
    icon: "📍",
    color: "text-yellow-600"
  },
  {
    id: 4,
    type: "extra",
    message: "Extra Communication class added for exam prep",
    time: "2 hours ago",
    icon: "➕",
    color: "text-blue-600"
  }
];

export default function RecentUpdates() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Updates</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400">
          View All
        </button>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {updates.map((update) => (
            <div key={update.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="text-lg">{update.icon}</div>
              <div className="flex-1">
                <p className="text-sm text-gray-800 dark:text-white font-medium">
                  {update.message}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {update.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
