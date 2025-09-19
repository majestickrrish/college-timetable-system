"use client";
import React from "react";

export default function SemesterInfo() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800 p-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Semester Information</h3>
      
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 p-4 rounded-lg">
          <h4 className="font-medium text-gray-800 dark:text-white text-sm mb-2">Current Semester</h4>
          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">Spring 2025</p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">6th Semester • Final Year</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400">42</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Total Credits</div>
          </div>
          <div className="text-center p-3 bg-green-50 dark:bg-green-900/10 rounded-lg">
            <div className="text-lg font-bold text-green-600 dark:text-green-400">11</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Subjects</div>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Semester Start</span>
            <span className="font-medium text-gray-800 dark:text-white">Jan 15, 2025</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Semester End</span>
            <span className="font-medium text-gray-800 dark:text-white">May 31, 2025</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Mid-term Exams</span>
            <span className="font-medium text-gray-800 dark:text-white">Mar 15-22</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Final Exams</span>
            <span className="font-medium text-gray-800 dark:text-white">May 10-25</span>
          </div>
        </div>
      </div>
    </div>
  );
}
