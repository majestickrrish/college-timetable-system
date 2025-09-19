"use client";
import React from "react";

// 4 main subjects with different colors
const subjects = {
    math: { name: "Mathematics", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/10 dark:text-blue-400" },
    science: { name: "Applied Science", color: "bg-red-100 text-red-700 dark:bg-red-900/10 dark:text-red-400" },
    physics: { name: "Physics", color: "bg-green-100 text-green-700 dark:bg-green-900/10 dark:text-green-400" },
    chemistry: { name: "Chemistry", color: "bg-purple-100 text-purple-700 dark:bg-purple-900/10 dark:text-purple-400" }
};

// 22 classes spread across the week
const timetableData = [
    {
        time: "09:00",
        mon: { subject: subjects.math.name, time: "09:00-09:45", color: subjects.math.color },
        tue: { subject: subjects.science.name, time: "09:00-09:45", color: subjects.science.color },
        wed: { subject: subjects.physics.name, time: "09:00-09:45", color: subjects.physics.color },
        thu: { subject: subjects.chemistry.name, time: "09:00-09:45", color: subjects.chemistry.color },
        fri: { subject: subjects.math.name, time: "09:00-09:45", color: subjects.math.color }
    },
    {
        time: "10:00",
        mon: { subject: subjects.science.name, time: "10:00-10:45", color: subjects.science.color },
        tue: { subject: subjects.math.name, time: "10:00-10:45", color: subjects.math.color },
        wed: { subject: subjects.chemistry.name, time: "10:00-10:45", color: subjects.chemistry.color },
        fri: { subject: subjects.science.name, time: "10:00-10:45", color: subjects.science.color }
    },
    {
        time: "11:00",
        mon: { subject: subjects.physics.name, time: "11:00-11:45", color: subjects.physics.color },
        tue: { subject: subjects.chemistry.name, time: "11:00-11:45", color: subjects.chemistry.color },
        wed: { subject: subjects.math.name, time: "11:00-11:45", color: subjects.math.color },
        thu: { subject: subjects.science.name, time: "11:00-11:45", color: subjects.science.color },
        fri: { subject: subjects.physics.name, time: "11:00-11:45", color: subjects.physics.color }
    },
    {
        time: "12:00",
        tue: { subject: subjects.physics.name, time: "12:00-12:45", color: subjects.physics.color },
        wed: { subject: subjects.science.name, time: "12:00-12:45", color: subjects.science.color },
        thu: { subject: subjects.math.name, time: "12:00-12:45", color: subjects.math.color },
        fri: { subject: subjects.chemistry.name, time: "12:00-12:45", color: subjects.chemistry.color }
    },
    { time: "13:00" }, // Lunch break
    {
        time: "14:00",
        mon: { subject: subjects.math.name, time: "14:00-14:45", color: subjects.math.color },
        tue: { subject: subjects.science.name, time: "14:00-14:45", color: subjects.science.color },
        wed: { subject: subjects.physics.name, time: "14:00-14:45", color: subjects.physics.color }
    },
    {
        time: "15:00",
        mon: { subject: subjects.science.name, time: "15:00-15:45", color: subjects.science.color }
    }
];

const days = [
    { key: "time", label: "Week" },
    { key: "mon", label: "Mon", date: "14" },
    { key: "tue", label: "Tue", date: "15" },
    { key: "wed", label: "Wed", date: "16" },
    { key: "thu", label: "Thu", date: "17" },
    { key: "fri", label: "Fri", date: "18" },
    { key: "sat", label: "Sat", date: "19" },
    { key: "sun", label: "Sun", date: "20" }
];

export default function TeacherTimetable() {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
            {/* Header */}
            <div className="px-6 py-3 border-b border-gray-200 dark:border-gray-800">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">My Timetable</h2>
            </div>

            {/* Table */}
            <div className="p-4">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        {/* Table Header */}
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-800/30 rounded-lg">
                                {days.map((day, index) => (
                                    <th key={day.key} className={`text-center px-3 py-2 ${index === 0 ? 'rounded-l-lg text-left' : index === days.length - 1 ? 'rounded-r-lg' : ''}`}>
                                        <div className="text-[10px] font-medium text-gray-500 dark:text-gray-400 uppercase">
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


                        {/* Table Body */}
                        <tbody>
                            {timetableData.map((row, index) => (
                                <tr key={index} className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                                    <td className="px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 w-12">
                                        {row.time}
                                    </td>
                                    {days.slice(1).map((day) => {
                                        const classData = row[day.key as keyof typeof row];
                                        return (
                                            <td key={day.key} className="px-3 py-1.5 min-w-[90px]">
                                                {classData && typeof classData === 'object' && 'subject' in classData ? (
                                                    <div className={`rounded-md px-2 py-1.5 ${classData.color} text-center`}>
                                                        <div className="font-medium text-[11px] leading-tight mb-0.5">{classData.subject}</div>
                                                        <div className="text-[9px] opacity-75 flex items-center justify-center gap-0.5">
                                                            <svg className="w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            {classData.time}
                                                        </div>
                                                    </div>
                                                ) : row.time === "13:00" ? (
                                                    <div className="h-8 flex items-center justify-center">
                                                        <span className="text-[9px] text-gray-400 dark:text-gray-500 font-medium">LUNCH</span>
                                                    </div>
                                                ) : (
                                                    <div className="h-8"></div>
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
