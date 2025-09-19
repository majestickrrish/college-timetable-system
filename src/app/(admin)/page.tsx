import type { Metadata } from "next";
import React from "react";
import TimetableMetrics from "@/components/timetable/TimetableMetrics";
import TimetableWelcome from "@/components/timetable/TimetableWelcome";
import FacultyWorkload from "@/components/timetable/FacultyWorkload";
import RoomUtilization from "@/components/timetable/RoomUtilization";
import TimetableCalendar from "@/components/timetable/TimetableCalendar";
import UpcomingSchedule from "@/components/timetable/UpcomingSchedule";
import WorkProgress from "@/components/timetable/WorkProgress";
import TimetableHealth from "@/components/timetable/TimetableHealth";

export const metadata: Metadata = {
  title: "Smart Classroom and Timetable Scheduler | Dashboard",
  description: "Smart timetable management with optimization and verification",
};

export default function TimetableDashboard() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Welcome Section */}
      <div className="col-span-12 xl:col-span-8">
        <TimetableWelcome />
      </div>

      {/* Calendar */}
      <div className="col-span-12 xl:col-span-4">
        <TimetableCalendar />
      </div>

      {/* Metrics - positioned below welcome section */}
      <div className="col-span-12 xl:col-span-8">
        <TimetableMetrics />
      </div>

      {/* Empty space to align with calendar */}
      <div className="col-span-12 xl:col-span-4">
        <UpcomingSchedule />
      </div>

      {/* Faculty Workload & Room Utilization */}
      <div className="col-span-12 lg:col-span-6">
        <FacultyWorkload />
      </div>

      <div className="col-span-12 lg:col-span-6">
        <RoomUtilization />
      </div>

      {/* Work Progress & Overall Health */}
      <div className="col-span-12 lg:col-span-6">
        <WorkProgress />
      </div>

      <div className="col-span-12 lg:col-span-6">
        <TimetableHealth />
      </div>
    </div>
  );
}
