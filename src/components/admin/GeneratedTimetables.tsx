"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

type FormData = {
  classrooms: number;
  batches: number;
  subjectsPerSemester: number;
  subjectNames: string[];
  maxClassesPerDay: number;
  classesPerSubject: number;
  facultyData: Array<{
    name: string;
    subjects: string[];
    availability: string;
  }>;
  averageLeave: number;
  specialSlots: Array<{
    name: string;
    day: string;
    time: string;
  }>;
};

type TimetableOption = {
  id: number;
  name: string;
  score: number;
  efficiency: number;
  conflicts: number;
  utilization: number;
  description: string;
  schedule: any; // Simplified for prototype
};

const sampleTimetableOptions: TimetableOption[] = [
  {
    id: 1,
    name: "Optimized for Faculty Efficiency",
    score: 94,
    efficiency: 96,
    conflicts: 0,
    utilization: 89,
    description: "Minimizes faculty workload gaps and maximizes teaching efficiency. Best for faculty satisfaction.",
    schedule: {} // Would contain actual timetable data
  },
  {
    id: 2,
    name: "Balanced Distribution",
    score: 91,
    efficiency: 88,
    conflicts: 1,
    utilization: 92,
    description: "Even distribution of classes throughout the week. Good balance between all parameters.",
    schedule: {}
  },
  {
    id: 3,
    name: "Maximum Room Utilization",
    score: 88,
    efficiency: 85,
    conflicts: 2,
    utilization: 97,
    description: "Optimizes classroom usage and minimizes idle time. Best for resource management.",
    schedule: {}
  },
  {
    id: 4,
    name: "Conflict-Free Priority",
    score: 86,
    efficiency: 90,
    conflicts: 0,
    utilization: 84,
    description: "Zero scheduling conflicts with good distribution. Most reliable option.",
    schedule: {}
  }
];

interface GeneratedTimetablesProps {
  formData: FormData;
  onBack: () => void;
}

export default function GeneratedTimetables({ formData, onBack }: GeneratedTimetablesProps) {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(false);

  const handleSelectOption = (optionId: number) => {
    setSelectedOption(optionId);
    setShowConfirmModal(true);
  };

  const handleConfirmPublish = async () => {
    setIsPublishing(true);
    
    // Simulate publishing process
    setTimeout(() => {
      setIsPublishing(false);
      setIsPublished(true);
      setShowConfirmModal(false);
    }, 3000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20";
    if (score >= 80) return "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20";
    return "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20";
  };

  if (isPublished) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800 p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 dark:bg-green-900/20">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          Master Timetable Published Successfully! 🎉
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          The selected timetable has been published and is now live across all systems.
          Students and faculty can now access their updated schedules.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Go to Dashboard
          </button>
          <button
            onClick={onBack}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Generate Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Generated Timetable Options</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Solver generated {sampleTimetableOptions.length} optimized timetables. Compare and select the best option.
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            ← Back to Configuration
          </button>
        </div>

        {/* Generation Summary */}
        <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10 border-b border-gray-200 dark:border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="font-semibold text-gray-800 dark:text-white">{formData.classrooms}</div>
              <div className="text-gray-600 dark:text-gray-400">Classrooms</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-800 dark:text-white">{formData.batches}</div>
              <div className="text-gray-600 dark:text-gray-400">Batches</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-800 dark:text-white">{formData.subjectsPerSemester}</div>
              <div className="text-gray-600 dark:text-gray-400">Subjects</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-800 dark:text-white">{formData.facultyData.length}</div>
              <div className="text-gray-600 dark:text-gray-400">Faculty</div>
            </div>
          </div>
        </div>

        {/* Timetable Options */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sampleTimetableOptions.map((option) => (
              <div key={option.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600">
                {/* Option Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                      {option.name}
                    </h3>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(option.score)}`}>
                      Score: {option.score}%
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      #{option.id}
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800 dark:text-white">{option.efficiency}%</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Efficiency</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800 dark:text-white">{option.conflicts}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Conflicts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800 dark:text-white">{option.utilization}%</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Utilization</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {option.description}
                </p>

                {/* Progress Bars */}
                <div className="space-y-2 mb-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Overall Score</span>
                      <span>{option.score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${option.score}%` }}></div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                    Preview Details
                  </button>
                  <button
                    onClick={() => handleSelectOption(option.id)}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm font-medium"
                  >
                    Select This Option
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 rounded-lg dark:border-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Option</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">Score</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">Efficiency</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">Conflicts</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">Utilization</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {sampleTimetableOptions.map((option) => (
                    <tr key={option.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-4 py-3 text-sm font-medium text-gray-800 dark:text-white">
                        {option.name}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(option.score)}`}>
                          {option.score}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-sm text-gray-600 dark:text-gray-300">{option.efficiency}%</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-600 dark:text-gray-300">{option.conflicts}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-600 dark:text-gray-300">{option.utilization}%</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleSelectOption(option.id)}
                          className="px-3 py-1 bg-purple-600 text-white rounded text-xs hover:bg-purple-700"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 dark:bg-gray-800">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 dark:bg-purple-900/20">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                Confirm Timetable Selection
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Are you sure you want to publish <strong>"{sampleTimetableOptions.find(opt => opt.id === selectedOption)?.name}"</strong> as the Master Timetable?
                <br /><br />
                This will replace the current timetable and notify all students and faculty.
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  disabled={isPublishing}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmPublish}
                  disabled={isPublishing}
                  className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium flex items-center justify-center gap-2"
                >
                  {isPublishing ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Publishing...
                    </>
                  ) : (
                    "Confirm & Publish"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
