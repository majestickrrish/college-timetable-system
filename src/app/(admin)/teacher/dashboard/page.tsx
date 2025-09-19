import type { Metadata } from "next";
import React from "react";
import TeacherMetrics from "@/components/teacher/TeacherMetrics";
import TeacherTimetable from "@/components/teacher/TeacherTimetable";
import TeacherCalendar from "@/components/teacher/TeacherCalendar";
import UpcomingEvents from "@/components/teacher/UpcomingEvents";

export const metadata: Metadata = {
  title: "Teacher Dashboard | Timetable Management System",
  description: "Teacher portal for managing classes, leaves, and schedules",
};

export default function TeacherDashboard() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Main Content Area */}
      <div className="col-span-12 xl:col-span-8">
        {/* Metrics */}
        <div className="mb-6">
          <TeacherMetrics />
        </div>
        
        {/* Timetable */}
        <TeacherTimetable />
      </div>

      {/* Right Sidebar - Calendar & Events */}
      <div className="col-span-12 xl:col-span-4">
        <div className="space-y-6">
          <TeacherCalendar />
          <UpcomingEvents />
        </div>
      </div>
    </div>
  );
}
