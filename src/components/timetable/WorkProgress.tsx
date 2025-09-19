"use client";
import React from "react";

interface ProgressItem {
  id: number;
  title: string;
  progress: number;
  status: "completed" | "in-progress" | "pending";
  dueDate: string;
}

const workItems: ProgressItem[] = [
  {
    id: 1,
    title: "Computer Science Timetable",
    progress: 85,
    status: "in-progress",
    dueDate: "Tomorrow"
  },
  {
    id: 2,
    title: "Mathematics Department Schedule",
    progress: 100,
    status: "completed", 
    dueDate: "Completed"
  },
  {
    id: 3,
    title: "Physics Lab Allocation",
    progress: 45,
    status: "in-progress",
    dueDate: "3 days left"
  },
  {
    id: 4,
    title: "Final Exam Schedule",
    progress: 20,
    status: "pending",
    dueDate: "Next week"
  }
];

export default function WorkProgress() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 dark:text-green-400";
      case "in-progress":
        return "text-blue-600 dark:text-blue-400";
      case "pending":
        return "text-gray-500 dark:text-gray-400";
      default:
        return "text-gray-500 dark:text-gray-400";
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 50) return "bg-blue-500";
    return "bg-yellow-500";
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Work Progress
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track your timetable creation progress
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400">
            See All
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {workItems.map((item) => (
          <div key={item.id} className="border-b border-gray-100 pb-4 last:border-b-0 dark:border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800 dark:text-white/90">
                {item.title}
              </h4>
              <div className="flex items-center gap-2">
                <span className={`text-sm ${getStatusColor(item.status)}`}>
                  {item.dueDate}
                </span>
                <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {item.progress}%
                </span>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(item.progress)}`}
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
