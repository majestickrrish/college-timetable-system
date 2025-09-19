"use client";
import React from "react";
import Badge from "../ui/badge/Badge";
import { ArrowUpIcon, ArrowDownIcon } from "@/icons";

// Custom icons for timetable metrics
const ClassroomIcon = () => (
  <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const ClockIcon = () => (
  <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UsersIcon = () => (
  <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default function TimetableMetrics() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
      {/* Total Classrooms */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] md:p-5">
        <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-xl dark:bg-purple-900/20 mb-4">
          <ClassroomIcon />
        </div>
        <div className="text-center">
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Total
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-2">
            Classrooms
          </span>
          <h4 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-2">
            1220
          </h4>
          <div className="flex items-center justify-center">
            <Badge color="success">
              <ArrowUpIcon />
              11.01%
            </Badge>
          </div>
        </div>
      </div>

      {/* Total Faculties */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] md:p-5">
        <div className="flex items-center justify-center w-10 h-10 bg-teal-100 rounded-xl dark:bg-teal-900/20 mb-4">
          <UsersIcon />
        </div>
        <div className="text-center">
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Total
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-2">
            Faculties
          </span>
          <h4 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-2">
            07
          </h4>
          <div className="flex items-center justify-center">
            <Badge color="warning">
              <ArrowDownIcon />
              2.05%
            </Badge>
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] md:p-5">
        <div className="flex items-center justify-center w-10 h-10 bg-red-100 rounded-xl dark:bg-red-900/20 mb-4">
          <ClockIcon />
        </div>
        <div className="text-center">
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Pending
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-2">
            Approvals
          </span>
          <h4 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-2">
            43
          </h4>
          <div className="flex items-center justify-center">
            <Badge color="error">
              <ArrowDownIcon />
              5.05%
            </Badge>
          </div>
        </div>
      </div>

      {/* Total Lectures */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] md:p-5">
        <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-xl dark:bg-green-900/20 mb-4">
          <CheckIcon />
        </div>
        <div className="text-center">
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Total
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400 mb-2">
            Lectures
          </span>
          <h4 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-2">
            1550
          </h4>
          <div className="flex items-center justify-center">
            <Badge color="success">
              <ArrowUpIcon />
              8.12%
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
