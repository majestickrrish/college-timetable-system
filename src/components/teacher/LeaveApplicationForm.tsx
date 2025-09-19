"use client";
import React, { useState } from "react";

export default function LeaveApplicationForm() {
    const [formData, setFormData] = useState({
        startDate: "",
        startTime: "",
        endDate: "",
        endTime: "",
        reason: "",
        document: null as File | null
    });

    const [showPopup, setShowPopup] = useState(false);
    const [popupStep, setPopupStep] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData(prev => ({
                ...prev,
                document: e.target.files![0]
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.document) {
            alert("Please upload a signed leave application document");
            return;
        }

        setShowPopup(true);
        setIsProcessing(true);
        setPopupStep(0);

        // Step 1: Processing (2 seconds)
        setTimeout(() => {
            setPopupStep(1);

            // Step 2: Verification (2 seconds)
            setTimeout(() => {
                setPopupStep(2);
                setIsProcessing(false);

                // Step 3: Auto close after 3 seconds
                setTimeout(() => {
                    setShowPopup(false);
                    setPopupStep(0);
                    // Reset form
                    setFormData({
                        startDate: "",
                        startTime: "",
                        endDate: "",
                        endTime: "",
                        reason: "",
                        document: null
                    });
                    // Reset file input
                    const fileInput = document.getElementById('document') as HTMLInputElement;
                    if (fileInput) fileInput.value = '';
                }, 3000);
            }, 2000);
        }, 2000);
    };

    const popupMessages = [
        {
            title: "Processing Application...",
            message: "Verifying digital signature",
            icon: (
                <div className="w-16 h-16 mx-auto mb-4 relative">
                    <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                </div>
            )
        },
        {
            title: "Signature Verified",
            message: "Document is legitimate and verified",
            icon: (
                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center dark:bg-green-900/20">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
            )
        },
        {
            title: "Leave Approved!",
            message: "Live timetable updated. Replacement teacher assigned.",
            icon: (
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center dark:bg-blue-900/20">
                    <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            )
        }
    ];


    return (
        <>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm dark:bg-white/[0.03] dark:border-gray-800">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Apply for Leave</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Fill in the details and upload signed application
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Start Date & Time */}
                        <div className="space-y-4">
                            <h3 className="font-medium text-gray-700 dark:text-gray-300">Leave Start</h3>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Start Date *
                                </label>
                                <input
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Start Time *
                                </label>
                                <input
                                    type="time"
                                    name="startTime"
                                    value={formData.startTime}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                />
                            </div>
                        </div>

                        {/* End Date & Time */}
                        <div className="space-y-4">
                            <h3 className="font-medium text-gray-700 dark:text-gray-300">Leave End</h3>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    End Date *
                                </label>
                                <input
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleInputChange}
                                    required
                                    min={formData.startDate} // Can't end before start date
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    End Time *
                                </label>
                                <input
                                    type="time"
                                    name="endTime"
                                    value={formData.endTime}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                />
                            </div>
                        </div>

                        {/* Document Upload */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Signed Application Document *
                            </label>
                            <div className="relative">
                                <input
                                    type="file"
                                    id="document"
                                    name="document"
                                    onChange={handleFileChange}
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/20 dark:file:text-blue-400"
                                />
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Accepted formats: PDF, JPG, PNG (Max 5MB)
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Reason */}
                    <div className="mt-6">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Reason for Leave *
                        </label>
                        <textarea
                            name="reason"
                            value={formData.reason}
                            onChange={handleInputChange}
                            required
                            rows={4}
                            placeholder="Please provide a brief reason for your leave request..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white resize-none"
                        />
                    </div>

                    Quick Time Presets
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Quick Presets:</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, startTime: "09:00", endTime: "17:00" }))}
                className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 dark:bg-blue-900/20 dark:text-blue-400"
              >
                Full Day (9 AM - 5 PM)
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, startTime: "09:00", endTime: "13:00" }))}
                className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-md hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400"
              >
                Morning Half (9 AM - 1 PM)
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, startTime: "13:00", endTime: "17:00" }))}
                className="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 dark:bg-purple-900/20 dark:text-purple-400"
              >
                Afternoon Half (1 PM - 5 PM)
              </button>
            </div>
          </div>

                    {/* Submit Button */}
                    <div className="mt-8">
                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            {isProcessing ? (
                                <>
                                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                    Submit Leave Application
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Verification Popup */}
            {showPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center dark:bg-gray-800">
                        {popupMessages[popupStep].icon}
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                            {popupMessages[popupStep].title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            {popupMessages[popupStep].message}
                        </p>
                        {isProcessing && popupStep === 0 && (
                            <div className="flex justify-center">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Please wait...</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

        </>
    );
}
