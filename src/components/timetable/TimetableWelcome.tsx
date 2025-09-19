"use client";
import React from "react";

export default function TimetableWelcome() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50 p-5 dark:border-gray-800 dark:from-purple-900/20 dark:to-blue-900/20 md:p-6 h-full flex flex-col">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between h-full">
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-lg font-bold text-gray-800 dark:text-white/90 lg:text-xl">
            Welcome To
          </h2>
          <h3 className="mt-1 text-xl font-bold text-gray-800 dark:text-white/90 lg:text-2xl">
            Your Timetable
          </h3>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white/90 lg:text-2xl">
            Command Center
          </h3>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
            Teacher Jane Doe's leave for Monday 10-11 AM has been approved.
          </p>
          <button className="mt-6 rounded-lg bg-purple-600 px-5 py-3 text-sm font-medium text-white hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 self-start">
            Learn More
          </button>
        </div>
        
        <div className="mt-4 lg:mt-0 lg:ml-6 flex items-center justify-center flex-1">
          <div className="relative h-48 w-full lg:h-56 lg:w-80">
            {/* Illustration - matches the dashboard image */}
            <div className="flex h-full w-full items-center justify-center">
              <div className="relative">
                {/* Main illustration container */}
                <div className="relative h-48 w-72 rounded-lg bg-white/30 p-4">
                  {/* Calendar/Schedule illustration */}
                  <div className="grid grid-cols-7 gap-1 mb-4">
                    {Array.from({length: 21}).map((_, i) => (
                      <div key={i} className="h-2 w-2 rounded bg-blue-200 opacity-60" />
                    ))}
                  </div>
                  
                  {/* Character illustration placeholder */}
                  <div className="absolute bottom-3 right-4 h-16 w-14 rounded-lg bg-purple-200 flex items-center justify-center">
                    <div className="text-sm text-purple-700">👩‍🏫</div>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-2 right-8 h-5 w-5 rounded-full bg-green-200" />
                  <div className="absolute top-8 left-4 h-3 w-7 rounded bg-blue-300" />
                  <div className="absolute top-12 right-12 h-4 w-4 rounded-full bg-yellow-200" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
