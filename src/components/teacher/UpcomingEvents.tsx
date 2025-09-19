"use client";
import React from "react";

const events = [
  {
    title: "Applied Science Cancelled",
    date: "2nd of February • Tuesday",
    time: "11:30 - 12:30",
    type: "cancelled",
    color: "border-l-red-400 bg-red-50"
  },
  {
    title: "Technology Exam",
    date: "5th of February • Wednesday", 
    time: "11:30 - 12:30",
    type: "exam",
    color: "border-l-orange-400 bg-orange-50"
  },
  {
    title: "Your leave has been approved",
    date: "5th of February • Tuesday",
    time: "11:30 - 12:30", 
    type: "approved",
    color: "border-l-yellow-400 bg-yellow-50"
  },
  {
    title: "In-Person Conference",
    date: "6th of February • Monday",
    time: "11:30 - 12:30",
    type: "conference", 
    color: "border-l-green-400 bg-green-50"
  }
];

export default function UpcomingEvents() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 dark:bg-white/[0.03] dark:border-gray-800">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Upcoming Events
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        1st Feb Monday • 7th Feb Sunday
      </p>

      <div className="space-y-3">
        {events.map((event, index) => (
          <div key={index} className={`border-l-4 rounded-lg p-3 ${event.color} dark:bg-opacity-20`}>
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center mt-0.5">
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800 dark:text-white text-sm">
                  {event.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {event.date}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{event.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
