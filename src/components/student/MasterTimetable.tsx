"use client";
import React from "react";

// Permanent semester timetable data
const masterTimetableData = [
    {
        time: "09:00",
        mon: { subject: "Data Structures & Algorithms", teacher: "Dr. Smith", room: "CS-101", credits: 4, color: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/10 dark:text-blue-400" },
        tue: { subject: "Advanced Mathematics", teacher: "Prof. Johnson", room: "M-205", credits: 3, color: "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/10 dark:text-green-400" },
        wed: { subject: "Physics Laboratory", teacher: "Dr. Brown", room: "P-Lab-1", credits: 2, color: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/10 dark:text-purple-400" },
        thu: { subject: "Organic Chemistry", teacher: "Prof. Davis", room: "C-301", credits: 3, color: "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/10 dark:text-yellow-400" },
        fri: { subject: "English Literature", teacher: "Ms. Taylor", room: "E-201", credits: 2, color: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/10 dark:text-indigo-400" }
    },
    {
        time: "10:00",
        mon: { subject: "Algorithm Analysis", teacher: "Dr. Smith", room: "CS-102", credits: 3, color: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/10 dark:text-blue-400" },
        tue: { subject: "Statistical Methods", teacher: "Prof. Anderson", room: "M-203", credits: 3, color: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/10 dark:text-orange-400" },
        wed: { subject: "Computer Systems Lab", teacher: "Dr. Wilson", room: "CS-Lab-A", credits: 2, color: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-900/10 dark:text-teal-400" },
        thu: { subject: "Research Methodology", teacher: "Prof. Kumar", room: "R-101", credits: 2, color: "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/10 dark:text-gray-400" },
        fri: { subject: "Technical Writing", teacher: "Ms. Garcia", room: "E-202", credits: 2, color: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/10 dark:text-indigo-400" }
    },
    {
        time: "11:00",
        mon: { subject: "Database Management", teacher: "Prof. Lee", room: "CS-103", credits: 4, color: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/10 dark:text-emerald-400" },
        tue: { subject: "Calculus & Analysis", teacher: "Dr. Kumar", room: "M-201", credits: 4, color: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/10 dark:text-orange-400" },
        wed: { subject: "Software Project", teacher: "Dr. Smith", room: "CS-104", credits: 3, color: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-900/10 dark:text-pink-400" },
        thu: { subject: "Physical Chemistry", teacher: "Prof. Davis", room: "C-302", credits: 3, color: "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/10 dark:text-yellow-400" },
        fri: { subject: "Communication Skills", teacher: "Ms. Taylor", room: "E-203", credits: 2, color: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-900/10 dark:text-violet-400" }
    },
    { time: "12:00" }, // Lunch break
    {
        time: "13:00",
        mon: { subject: "Software Engineering", teacher: "Dr. White", room: "CS-201", credits: 4, color: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-900/10 dark:text-cyan-400" },
        tue: { subject: "Applied Statistics", teacher: "Prof. Anderson", room: "M-204", credits: 3, color: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/10 dark:text-orange-400" },
        wed: { subject: "Computer Networks", teacher: "Dr. Black", room: "CS-105", credits: 3, color: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/10 dark:text-rose-400" },
        thu: { subject: "Environmental Science", teacher: "Prof. Green", room: "E-301", credits: 2, color: "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/10 dark:text-green-400" },
        fri: { subject: "Professional Ethics", teacher: "Dr. Moore", room: "E-401", credits: 2, color: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-900/10 dark:text-violet-400" }
    },
    {
        time: "14:00",
        tue: { subject: "Advanced Lab Session", teacher: "Dr. Wilson", room: "CS-Lab-B", credits: 2, color: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-900/10 dark:text-teal-400" },
        wed: { subject: "Thesis Seminar", teacher: "Prof. Black", room: "R-102", credits: 2, color: "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/10 dark:text-gray-400" },
        thu: { subject: "Industry Interaction", teacher: "Guest Faculty", room: "A-Hall", credits: 1, color: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/10 dark:text-amber-400" }
    }
];

const days = [
    { key: "time", label: "Time" },
    { key: "mon", label: "Monday" },
    { key: "tue", label: "Tuesday" },
    { key: "wed", label: "Wednesday" },
    { key: "thu", label: "Thursday" },
    { key: "fri", label: "Friday" }
];

export default function MasterTimetable() {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Master Timetable</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Computer Science Engineering - 6th Semester</p>
                        <div className="flex items-center gap-4 mt-2 text-xs">
                            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded dark:bg-purple-900/20 dark:text-purple-400">
                                Total Credits: 42
                            </span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded dark:bg-blue-900/20 dark:text-blue-400">
                                Core Subjects: 8
                            </span>
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded dark:bg-green-900/20 dark:text-green-400">
                                Electives: 3
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm font-medium">
                            Download PDF
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                            Print
                        </button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="p-4">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead>
                            <tr className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                                {days.map((day, index) => (
                                    <th key={day.key} className={`text-center px-3 py-2 ${index === 0 ? 'rounded-l-lg text-left' : index === days.length - 1 ? 'rounded-r-lg' : ''}`}>
                                        <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                            {day.label}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {masterTimetableData.map((row, index) => (
                                <tr key={index} className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                                    <td className="px-3 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400 w-20 bg-gray-50/50 dark:bg-gray-800/20">
                                        {row.time}
                                    </td>
                                    {days.slice(1).map((day) => {
                                        const classData = row[day.key as keyof typeof row];
                                        return (
                                            <td key={day.key} className="px-3 py-2 min-w-[140px]">
                                                {classData && typeof classData === 'object' && 'subject' in classData ? (
                                                    <div className={`rounded-lg p-3 border ${classData.color} hover:shadow-sm transition-all`}>
                                                        <div className="font-semibold text-sm mb-1 leading-tight">
                                                            {classData.subject}
                                                        </div>
                                                        <div className="space-y-1 text-[10px] opacity-90">
                                                            <div className="flex items-center gap-1">
                                                                <span>👨‍🏫</span>
                                                                <span>{classData.teacher}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <span>📍</span>
                                                                <span>{classData.room}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <span>📚</span>
                                                                <span>{classData.credits} Credits</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : row.time === "12:00" ? (
                                                    <div className="h-12 flex items-center justify-center">
                                                        <span className="text-sm text-gray-400 dark:text-gray-500 font-medium bg-gray-100 px-3 py-2 rounded-lg dark:bg-gray-800">
                                                            🍽️ LUNCH BREAK
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <div className="h-16"></div>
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
