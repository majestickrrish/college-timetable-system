"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ChevronLeftIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [userType, setUserType] = useState("student");

  return (
    <div className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800 overflow-x-hidden">
      {/* Animated Background Shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Large floating shapes */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-br from-purple-400/15 to-pink-600/15 rounded-full blur-2xl animate-bounce delay-2000"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-20 right-20 w-16 h-16 border-2 border-blue-300/30 dark:border-blue-500/30 rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-gradient-to-br from-indigo-400/20 to-blue-500/20 rotate-12 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-purple-400/30 rounded-full animate-ping delay-500"></div>
      </div>

      {/* Back button */}
      <Link
        href="/"
        className="fixed top-6 left-6 z-20 inline-flex items-center px-4 py-2 text-sm text-gray-600 bg-white/80 backdrop-blur-sm border border-white/20 rounded-full shadow-lg hover:bg-white/90 transition-all dark:text-gray-300 dark:bg-gray-800/80 dark:border-gray-700/30 dark:hover:bg-gray-800/90"
      >
        <ChevronLeftIcon />
        Back to home
      </Link>

      {/* Scrollable Content Container */}
      <div className="min-h-screen py-20 px-4 relative z-10">
        <div className="max-w-lg mx-auto">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 dark:bg-gray-800/90 dark:border-gray-700/30">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-75"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.168 18.477 18.582 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent dark:from-white dark:to-gray-300 mb-3">
                Welcome Back
              </h1>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                Sign in to your academic portal
              </p>
            </div>

            {/* User Type Selection */}
            <div className="mb-8">
              <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Choose your role</div>
              <div className="grid grid-cols-3 gap-2 p-2 bg-gray-50/80 backdrop-blur-sm rounded-2xl dark:bg-gray-700/50">
                {[
                  { value: "student", label: "Student", icon: "👨‍🎓" },
                  { value: "teacher", label: "Faculty", icon: "👨‍🏫" },
                  { value: "admin", label: "Admin", icon: "👨‍💼" }
                ].map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setUserType(type.value)}
                    className={`relative px-3 py-3 text-sm font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      userType === type.value
                        ? "bg-white text-blue-600 shadow-lg scale-105 dark:bg-gray-600 dark:text-blue-400"
                        : "text-gray-600 hover:text-gray-800 hover:bg-white/50 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-600/30"
                    }`}
                  >
                    <span className="block text-xl mb-1">{type.icon}</span>
                    <span className="text-xs">{type.label}</span>
                    {userType === type.value && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form className="space-y-6">
              {/* College ID */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  {userType === "student" ? "Student ID" : userType === "teacher" ? "Employee ID" : "Admin ID"}
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative">
                  <Input 
                    placeholder={
                      userType === "student" ? "e.g. 2024CS001" : 
                      userType === "teacher" ? "e.g. FAC001" : "e.g. ADM001"
                    } 
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-blue-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-blue-400 dark:focus:bg-gray-700/80"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  Email <span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative">
                  <Input 
                    placeholder={
                      userType === "student" ? "student@college.edu" : 
                      userType === "teacher" ? "faculty@college.edu" : "admin@college.edu"
                    } 
                    type="email"
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-blue-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-blue-400 dark:focus:bg-gray-700/80"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  Password <span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-blue-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-blue-400 dark:focus:bg-gray-700/80"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.83 9L15 12.16V12a3 3 0 00-3-3h-.17zm-4.3.8l1.55 1.55c-.05.21-.08.42-.08.65a3 3 0 003 3c.22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53a5 5 0 01-5-5c0-.79.2-1.53.53-2.2zm-.78-2.38l2.27 2.27L12 12.68l2.98 2.98 1.42-1.42L3.42 1.26 2 2.68l3.12 3.12C3.29 7.34 1.9 9.5 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l2.4 2.4 1.42-1.42L5.25 7.42z"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <Checkbox 
                    checked={isChecked} 
                    onChange={setIsChecked}
                    className="w-5 h-5 rounded-md"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-400 font-medium">
                    Remember me
                  </span>
                </div>
                <Link
                  href="/reset-password"
                  className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 font-semibold hover:underline transition-all"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Sign In Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/25"
                >
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
                  <span className="relative flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Sign in to {userType === "student" ? "Student" : userType === "teacher" ? "Faculty" : "Admin"} Portal
                  </span>
                </button>
              </div>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200/60 dark:border-gray-600/60"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white/90 text-gray-500 dark:bg-gray-800/90 dark:text-gray-400 font-medium backdrop-blur-sm">
                  Need assistance?
                </span>
              </div>
            </div>

            {/* Help Links */}
            <div className="text-center space-y-3">
              <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50/50 backdrop-blur-sm rounded-lg p-3 dark:bg-gray-700/30">
                📧 <span className="text-blue-600 font-semibold">support@college.edu</span> • 📞 +1 (555) 123-4567
              </div>
              <div className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">New to the college? </span>
                <Link
                  href="/signup"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-bold hover:underline transition-all"
                >
                  Create Account →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
