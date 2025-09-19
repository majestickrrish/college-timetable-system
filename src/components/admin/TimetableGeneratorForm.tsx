"use client";
import React, { useState } from "react";
import GeneratedTimetables from "./GeneratedTimetables";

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

export default function TimetableGeneratorForm() {
    const [currentStep, setCurrentStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const [formData, setFormData] = useState<FormData>({
        classrooms: 0,
        batches: 0,
        subjectsPerSemester: 0,
        subjectNames: [],
        maxClassesPerDay: 0,
        classesPerSubject: 0,
        facultyData: [],
        averageLeave: 0,
        specialSlots: []
    });

    const autoFillData = () => {
        const sampleData: FormData = {
            classrooms: 12,
            batches: 4,
            subjectsPerSemester: 8,
            subjectNames: [
                "Data Structures & Algorithms",
                "Database Management",
                "Software Engineering",
                "Computer Networks",
                "Operating Systems",
                "Web Development",
                "Machine Learning",
                "Digital Marketing"
            ],
            maxClassesPerDay: 6,
            classesPerSubject: 4,
            facultyData: [
                { name: "Dr. Smith", subjects: ["Data Structures & Algorithms", "Software Engineering"], availability: "Mon-Fri (9 AM - 5 PM)" },
                { name: "Prof. Johnson", subjects: ["Database Management", "Web Development"], availability: "Mon-Fri (10 AM - 4 PM)" },
                { name: "Dr. Wilson", subjects: ["Computer Networks", "Operating Systems"], availability: "Mon-Thu (9 AM - 6 PM)" },
                { name: "Ms. Taylor", subjects: ["Machine Learning", "Digital Marketing"], availability: "Tue-Fri (11 AM - 5 PM)" }
            ],
            averageLeave: 2,
            specialSlots: [
                { name: "Lab Session", day: "Wednesday", time: "2:00 PM - 4:00 PM" },
                { name: "Project Review", day: "Friday", time: "3:00 PM - 5:00 PM" }
            ]
        };

        setFormData(sampleData);
    };

    const handleGenerate = async () => {
        setIsGenerating(true);

        // Simulate AI processing time
        setTimeout(() => {
            setIsGenerating(false);
            setShowResults(true);
        }, 6000);
    };

    const handleInputChange = (field: keyof FormData, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    if (showResults) {
        return <GeneratedTimetables formData={formData} onBack={() => setShowResults(false)} />;
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
            {/* In the header section, change this: */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Configuration Parameters</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Set up your timetable generation parameters</p>
                </div>
                <button
                    onClick={autoFillData}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 text-sm font-medium flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Auto-Fill Sample Data
                </button>
            </div>

            <div className="p-6">
                <div className="space-y-8">
                    {/* Basic Configuration */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Basic Configuration</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Number of Classrooms *
                                </label>
                                <input
                                    type="number"
                                    value={formData.classrooms || ''}
                                    onChange={(e) => handleInputChange('classrooms', parseInt(e.target.value) || 0)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    placeholder="e.g., 12"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Number of Batches *
                                </label>
                                <input
                                    type="number"
                                    value={formData.batches || ''}
                                    onChange={(e) => handleInputChange('batches', parseInt(e.target.value) || 0)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    placeholder="e.g., 4"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Subjects per Semester *
                                </label>
                                <input
                                    type="number"
                                    value={formData.subjectsPerSemester || ''}
                                    onChange={(e) => handleInputChange('subjectsPerSemester', parseInt(e.target.value) || 0)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    placeholder="e.g., 8"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Subject Names */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Subject Names</h3>
                        <div className="space-y-2">
                            {formData.subjectNames.map((subject, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={subject}
                                        onChange={(e) => {
                                            const newSubjects = [...formData.subjectNames];
                                            newSubjects[index] = e.target.value;
                                            handleInputChange('subjectNames', newSubjects);
                                        }}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                        placeholder={`Subject ${index + 1}`}
                                    />
                                </div>
                            ))}
                            {formData.subjectNames.length === 0 && (
                                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                    <p>Use Auto-Fill or manually enter subject names</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Class Configuration */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Class Configuration</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Max Classes per Day *
                                </label>
                                <input
                                    type="number"
                                    value={formData.maxClassesPerDay || ''}
                                    onChange={(e) => handleInputChange('maxClassesPerDay', parseInt(e.target.value) || 0)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    placeholder="e.g., 6"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Classes per Subject per Week *
                                </label>
                                <input
                                    type="number"
                                    value={formData.classesPerSubject || ''}
                                    onChange={(e) => handleInputChange('classesPerSubject', parseInt(e.target.value) || 0)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    placeholder="e.g., 4"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Faculty Data */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Faculty Information</h3>
                        {formData.facultyData.length > 0 ? (
                            <div className="space-y-3">
                                {formData.facultyData.map((faculty, index) => (
                                    <div key={index} className="p-4 border border-gray-200 rounded-lg dark:border-gray-700">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 mb-1">Faculty Name</label>
                                                <p className="font-medium">{faculty.name}</p>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 mb-1">Subjects</label>
                                                <p className="text-sm">{faculty.subjects.join(", ")}</p>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 mb-1">Availability</label>
                                                <p className="text-sm">{faculty.availability}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-6 text-gray-500 dark:text-gray-400">
                                <p>Use Auto-Fill to populate faculty data</p>
                            </div>
                        )}
                    </div>

                    {/* Additional Settings */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Additional Settings</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Average Faculty Leave Days/Month
                                </label>
                                <input
                                    type="number"
                                    value={formData.averageLeave || ''}
                                    onChange={(e) => handleInputChange('averageLeave', parseInt(e.target.value) || 0)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    placeholder="e.g., 2"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Special Slots */}
                    {formData.specialSlots.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Special Fixed Slots</h3>
                            <div className="space-y-2">
                                {formData.specialSlots.map((slot, index) => (
                                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <span className="font-medium">{slot.name}</span>
                                                <span className="text-sm text-gray-500 ml-2">{slot.day} - {slot.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Generate Button */}
                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                        {/* In the generate button section, change the processing text: */}
                        <button
                            onClick={handleGenerate}
                            disabled={isGenerating || !formData.classrooms}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-lg transition-all flex items-center justify-center gap-3"
                        >
                            {isGenerating ? (
                                <>
                                    <svg className="animate-spin w-6 h-6" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <div className="text-left">
                                        <div>Generating Optimized Timetables...</div>
                                        <div className="text-sm opacity-90">Solver Engine Processing</div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    <div className="text-left">
                                        <div>Generate Timetables</div>
                                        <div className="text-sm opacity-90">Create multiple optimized options</div>
                                    </div>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
