"use client";
import React, { useState } from "react";

// Define proper types
type ClassData = {
  subject: string;
  teacher: string;
  room: string;
  status: 'normal' | 'canceled' | 'replacement' | 'room_change' | 'extra';
  color: string;
  note?: string; // Optional note property
};

type TimetableRow = {
  time: string;
  mon?: ClassData;
  tue?: ClassData;
  wed?: ClassData;
  thu?: ClassData;
  fri?: ClassData;
};

type DayColumn = {
  key: "time" | "mon" | "tue" | "wed" | "thu" | "fri";
  label: string;
  date?: string; // Optional date property
};

const timetableData: TimetableRow[] = [
  {
    time: "09:00",
    mon: { subject: "Data Structures", teacher: "Dr. Smith", room: "CS-101", status: "normal", color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400" },
    tue: { subject: "Mathematics", teacher: "Prof. Johnson", room: "M-205", status: "replacement", color: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400", note: "Replacement: Dr. Wilson" },
    wed: { subject: "Physics", teacher: "Dr. Brown", room: "P-102", status: "normal", color: "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400" },
    thu: { subject: "Chemistry", teacher: "Prof. Davis", room: "C-301", status: "room_change", color: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400", note: "Room changed to C-302" },
    fri: { subject: "English", teacher: "Ms. Taylor", room: "E-201", status: "normal", color: "bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400" }
  },
  {
    time: "10:00",
    mon: { subject: "Algorithms", teacher: "Dr. Smith", room: "CS-102", status: "normal", color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400" },
    tue: { subject: "Statistics", teacher: "Prof. Anderson", room: "M-203", status: "canceled", color: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-400", note: "Class canceled - Teacher on leave" },
    wed: { subject: "Lab Session", teacher: "Dr. Wilson", room: "CS-Lab", status: "normal", color: "bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/20 dark:text-teal-400" },
    fri: { subject: "Literature", teacher: "Ms. Taylor", room: "E-202", status: "normal", color: "bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400" }
  },
  {
    time: "11:00",
    mon: { subject: "Database", teacher: "Prof. Lee", room: "CS-103", status: "normal", color: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400" },
    tue: { subject: "Calculus", teacher: "Dr. Kumar", room: "M-201", status: "normal", color: "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400" },
    wed: { subject: "Project Work", teacher: "Dr. Smith", room: "CS-104", status: "normal", color: "bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900/20 dark:text-pink-400" },
    thu: { subject: "Organic Chemistry", teacher: "Prof. Davis", room: "C-302", status: "normal", color: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400" },
    fri: { subject: "Communication", teacher: "Ms. Garcia", room: "E-203", status: "extra", color: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400", note: "Extra class - Exam prep" }
  },
  { time: "12:00" }, // Lunch break
  {
    time: "13:00",
    mon: { subject: "Software Engineering", teacher: "Dr. White", room: "CS-201", status: "normal", color: "bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900/20 dark:text-cyan-400" },
    wed: { subject: "Research Methods", teacher: "Prof. Black", room: "R-101", status: "normal", color: "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400" },
    fri: { subject: "Ethics", teacher: "Dr. Moore", room: "E-301", status: "normal", color: "bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-900/20 dark:text-violet-400" }
  }
];

const days: DayColumn[] = [
  { key: "time", label: "Time" },
  { key: "mon", label: "Mon", date: "17" },
  { key: "tue", label: "Tue", date: "18" },
  { key: "wed", label: "Wed", date: "19" },
  { key: "thu", label: "Thu", date: "20" },
  { key: "fri", label: "Fri", date: "21" },
];

const getStatusIcon = (status: ClassData['status']) => {
  switch (status) {
    case "canceled":
      return <span className="text-red-500">❌</span>;
    case "replacement":
      return <span className="text-green-500">🔄</span>;
    case "room_change":
      return <span className="text-yellow-500">📍</span>;
    case "extra":
      return <span className="text-blue-500">➕</span>;
    default:
      return null;
  }
};

export default function StudentTimetable() {
  const [selectedClass, setSelectedClass] = useState<ClassData | null>(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Your Class Schedule</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Computer Science - Semester 6</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
            Export PDF
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Sync Calendar
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="px-6 py-3 bg-gray-50 dark:bg-gray-800/30 border-b border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-400 rounded"></div>
            <span>🔄 Replacement</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-400 rounded"></div>
            <span>❌ Canceled</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-400 rounded"></div>
            <span>📍 Room Change</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-400 rounded"></div>
            <span>➕ Extra Class</span>
          </div>
        </div>
      </div>
      
      {/* Table */}
      <div className="p-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/30 rounded-lg">
                {days.map((day, index) => (
                  <th key={day.key} className={`text-center px-3 py-3 ${index === 0 ? 'rounded-l-lg text-left' : index === days.length - 1 ? 'rounded-r-lg' : ''}`}>
                    <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                      {day.label}
                    </div>
                    {day.date && (
                      <div className="text-sm font-semibold text-gray-800 dark:text-white">
                        {day.date}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            
            <tbody>
              {timetableData.map((row, index) => (
                <tr key={index} className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                  <td className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 w-20">
                    {row.time}
                  </td>
                  {days.slice(1).map((day) => {
                    const classData = row[day.key as keyof TimetableRow] as ClassData | undefined;
                    return (
                      <td key={day.key} className="px-3 py-2 min-w-[140px]">
                        {classData ? (
                          <div className={`rounded-lg p-3 border-2 ${classData.color} relative cursor-pointer hover:shadow-sm transition-all`}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-xs">{classData.subject}</span>
                              {getStatusIcon(classData.status)}
                            </div>
                            <div className="text-[10px] opacity-80 space-y-0.5">
                              <div>👨‍🏫 {classData.teacher}</div>
                              <div>📍 {classData.room}</div>
                              {classData.note && (
                                <div className="text-[9px] font-medium mt-1 p-1 bg-black/10 rounded">
                                  {classData.note}
                                </div>
                              )}
                            </div>
                          </div>
                        ) : row.time === "12:00" ? (
                          <div className="h-12 flex items-center justify-center">
                            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded dark:bg-gray-800">
                              🍽️ LUNCH BREAK
                            </span>
                          </div>
                        ) : (
                          <div className="h-20"></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
