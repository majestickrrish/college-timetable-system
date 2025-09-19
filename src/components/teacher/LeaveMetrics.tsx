"use client";
import React from "react";

export default function LeaveMetrics() {
  // Realistic leave calculation:
  // Total annual leave: 24 days
  // Already approved and taken: 8 days  
  // Pending requests: 2 days (if approved, will be 10 total)
  // Rejected: 1 day (doesn't count towards usage)
  // Remaining balance: 24 - 8 = 16 days available

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
      {/* Pending Leaves */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 dark:bg-white/[0.03] dark:border-gray-800 text-center">
        <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4 dark:bg-yellow-900/20">
          <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Pending</p>
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white">2</h3>
        <p className="text-xs text-gray-400 mt-1">awaiting approval</p>
      </div>

      {/* Approved Leaves */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 dark:bg-white/[0.03] dark:border-gray-800 text-center">
        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4 dark:bg-green-900/20">
          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Approved</p>
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white">8</h3>
        <p className="text-xs text-gray-400 mt-1">days taken</p>
      </div>

      {/* Rejected Leaves */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 dark:bg-white/[0.03] dark:border-gray-800 text-center">
        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4 dark:bg-red-900/20">
          <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Rejected</p>
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white">1</h3>
        <p className="text-xs text-gray-400 mt-1">not counted</p>
      </div>

      {/* Leave Balance */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 dark:bg-white/[0.03] dark:border-gray-800 text-center">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 dark:bg-blue-900/20">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Leave Balance</p>
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white">16</h3>
        <p className="text-xs text-gray-400 mt-1">out of 24</p>
      </div>
    </div>
  );
}
