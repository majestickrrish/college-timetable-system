import type { Metadata } from "next";
import React from "react";
import MasterTimetable from "@/components/student/MasterTimetable";
import SemesterInfo from "@/components/student/SemesterInfo";
import TimetableActions from "@/components/student/TimetableActions";

export const metadata: Metadata = {
  title: "Master Timetable | Student Portal",
  description: "View your permanent semester timetable",
};

export default function MasterTimetablePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 dark:from-purple-900/10 dark:to-pink-900/10 border border-purple-100 dark:border-purple-800/30">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Master Timetable
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Your official semester timetable. This is the permanent schedule for your classes, 
          including all subjects, timings, and assigned teachers for the current academic term.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium dark:bg-purple-900/20 dark:text-purple-400">
            Current Semester: Spring 2025
          </span>
          <span className="text-gray-500 dark:text-gray-400">
            Valid until: May 31, 2025
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Timetable */}
        <div className="col-span-12 xl:col-span-8">
          <MasterTimetable />
        </div>

        {/* Sidebar */}
        <div className="col-span-12 xl:col-span-4 space-y-6">
          <SemesterInfo />
          <TimetableActions />
        </div>
      </div>
    </div>
  );
}
