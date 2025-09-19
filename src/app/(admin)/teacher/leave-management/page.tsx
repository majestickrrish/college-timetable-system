import type { Metadata } from "next";
import React from "react";
import LeaveMetrics from "@/components/teacher/LeaveMetrics";
import LeaveApplicationForm from "@/components/teacher/LeaveApplicationForm";
import RecentLeaves from "@/components/teacher/RecentLeaves";

export const metadata: Metadata = {
  title: "Leave Management | Teacher Portal",
  description: "Apply for leave and track leave status",
};

export default function LeaveManagement() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Metrics */}
      <div className="col-span-12">
        <LeaveMetrics />
      </div>

      {/* Leave Application Form */}
      <div className="col-span-12 xl:col-span-8">
        <LeaveApplicationForm />
      </div>

      {/* Recent Leaves */}
      <div className="col-span-12 xl:col-span-4">
        <RecentLeaves />
      </div>
    </div>
  );
}
