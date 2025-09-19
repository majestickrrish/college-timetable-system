import type { Metadata } from "next";
import React from "react";
import TimetableGeneratorForm from "@/components/admin/TimetableGeneratorForm";

export const metadata: Metadata = {
  title: "Generate Timetable | Admin Portal",
  description: "Automated timetable generation with optimization",
};

export default function GenerateTimetable() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 dark:from-purple-900/10 dark:to-pink-900/10 border border-purple-100 dark:border-purple-800/30">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Timetable Generator
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Generate optimized timetables using advanced algorithms. Configure parameters, 
          compare multiple options, and publish the perfect schedule for your institution.
        </p>
      </div>

      {/* Main Generator Form */}
      <TimetableGeneratorForm />
    </div>
  );
}
