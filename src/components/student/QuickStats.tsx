"use client";
import React from "react";

export default function QuickStats() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800 p-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Today's Overview</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Total Classes</span>
          <span className="font-semibold text-gray-800 dark:text-white">4</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Canceled</span>
          <span className="font-semibold text-red-600">1</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Room Changes</span>
          <span className="font-semibold text-yellow-600">1</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Attendance Rate</span>
          <span className="font-semibold text-green-600">92%</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          Next class in <span className="font-medium text-blue-600">25 minutes</span>
        </div>
      </div>
    </div>
  );
}
