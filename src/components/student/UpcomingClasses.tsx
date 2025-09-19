"use client";
import React from "react";

const upcomingClasses = [
  {
    subject: "Database Management",
    teacher: "Prof. Lee",
    time: "11:00 AM",
    room: "CS-103",
    status: "upcoming",
    minutesLeft: 25
  },
  {
    subject: "Software Engineering",
    teacher: "Dr. White", 
    time: "1:00 PM",
    room: "CS-201",
    status: "later",
    minutesLeft: 145
  },
  {
    subject: "Data Structures",
    teacher: "Dr. Smith",
    time: "9:00 AM",
    room: "CS-101",
    status: "tomorrow",
    day: "Tomorrow"
  }
];

export default function UpcomingClasses() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Upcoming Classes</h3>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {upcomingClasses.map((cls, index) => (
            <div key={index} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                {cls.time.split(':')[0]}
                <span className="text-xs">{cls.time.includes('AM') ? 'AM' : 'PM'}</span>
              </div>
              
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800 dark:text-white text-sm">
                  {cls.subject}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {cls.teacher} • {cls.room}
                </p>
                {cls.status === 'upcoming' && (
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                      Starts in {cls.minutesLeft} minutes
                    </span>
                  </div>
                )}
                {cls.status === 'later' && (
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                    In {Math.floor(cls.minutesLeft! / 60)}h {cls.minutesLeft! % 60}m
                  </span>
                )}
                {cls.status === 'tomorrow' && (
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {cls.day}
                  </span>
                )}
              </div>

              <div className="text-right">
                {cls.status === 'upcoming' && (
                  <button className="px-3 py-1 bg-green-100 text-green-700 rounded-md text-xs font-medium hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400">
                    Join Now
                  </button>
                )}
                {cls.status !== 'upcoming' && (
                  <div className="w-8 h-8 border-2 border-gray-200 dark:border-gray-600 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
