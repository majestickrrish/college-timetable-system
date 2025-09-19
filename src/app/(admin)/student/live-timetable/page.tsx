import type { Metadata } from "next";
import React from "react";
import StudentTimetable from "@/components/student/StudentTimetable";
import RecentUpdates from "@/components/student/RecentUpdates";
import UpcomingClasses from "@/components/student/UpcomingClasses";
import QuickStats from "@/components/student/QuickStats";

export const metadata: Metadata = {
  title: "Live Timetable | Student Portal",
  description: "View your live class schedule with real-time updates",
};

export default function LiveTimetable() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 dark:from-blue-900/10 dark:to-indigo-900/10 border border-blue-100 dark:border-blue-800/30">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Live Timetable
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Your personalized class schedule with real-time updates. Stay informed about canceled classes, 
          replacement teachers, room changes, and schedule modifications as they happen.
        </p>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-600 dark:text-green-400 font-medium">Live Updates Active</span>
          <span className="text-gray-500 dark:text-gray-400">• Last updated: 2 minutes ago</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Timetable */}
        <div className="col-span-12 xl:col-span-8">
          <StudentTimetable />
        </div>

        {/* Right Sidebar */}
        <div className="col-span-12 xl:col-span-4 space-y-6">
          <QuickStats />
          <UpcomingClasses />
        </div>
      </div>

      {/* Recent Updates - Full width below timetable and sidebar */}
      <div className="col-span-12">
        <RecentUpdates />
      </div>
    </div>
  );
}
