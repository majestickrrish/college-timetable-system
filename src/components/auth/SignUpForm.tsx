"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { ChevronLeftIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [userType, setUserType] = useState("student");

  return (
    <div className="relative bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800 overflow-x-hidden">
      {/* Animated Background Shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Large floating shapes */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-br from-teal-400/15 to-emerald-600/15 rounded-full blur-2xl animate-bounce delay-2000"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-20 left-20 w-16 h-16 border-2 border-emerald-300/30 dark:border-emerald-500/30 rounded-lg rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-20 right-20 w-12 h-12 bg-gradient-to-br from-teal-400/20 to-cyan-500/20 rotate-12 animate-pulse"></div>
        <div className="absolute top-2/3 left-1/3 w-6 h-6 bg-emerald-400/30 rounded-full animate-ping delay-500"></div>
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
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl blur-lg opacity-75"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent dark:from-white dark:to-gray-300 mb-3">
                Join Our College
              </h1>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                Create your academic portal account
              </p>
            </div>

            {/* User Type Selection */}
            <div className="mb-8">
              <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Register as</div>
              <div className="grid grid-cols-2 gap-3 p-2 bg-gray-50/80 backdrop-blur-sm rounded-2xl dark:bg-gray-700/50">
                {[
                  { value: "student", label: "Student", icon: "👨‍🎓" },
                  { value: "teacher", label: "Faculty", icon: "👨‍🏫" }
                ].map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setUserType(type.value)}
                    className={`relative px-4 py-4 text-sm font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      userType === type.value
                        ? "bg-white text-emerald-600 shadow-lg scale-105 dark:bg-gray-600 dark:text-emerald-400"
                        : "text-gray-600 hover:text-gray-800 hover:bg-white/50 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-600/30"
                    }`}
                  >
                    <span className="block text-2xl mb-2">{type.icon}</span>
                    <span className="text-sm">{type.label}</span>
                    {userType === type.value && (
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10 rounded-xl"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form className="space-y-5">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                    First Name<span className="text-red-500 ml-1">*</span>
                  </Label>
                  <Input 
                    type="text" 
                    placeholder="First name"
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-emerald-400 dark:focus:bg-gray-700/80"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                    Last Name<span className="text-red-500 ml-1">*</span>
                  </Label>
                  <Input 
                    type="text" 
                    placeholder="Last name"
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-emerald-400 dark:focus:bg-gray-700/80"
                  />
                </div>
              </div>

              {/* ID Field */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  {userType === "student" ? "Student ID" : "Employee ID"}<span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder={userType === "student" ? "e.g. 2024CS001" : "e.g. FAC001"}
                  className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-emerald-400 dark:focus:bg-gray-700/80"
                />
              </div>

              {/* Course/Department */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  {userType === "student" ? "Course" : "Department"}<span className="text-red-500 ml-1">*</span>
                </Label>
                <select className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:text-white dark:focus:border-emerald-400 dark:focus:bg-gray-700/80">
                  <option value="">Select {userType === "student" ? "course" : "department"}</option>
                  {userType === "student" ? (
                    <>
                      <option value="computer-science">Computer Science</option>
                      <option value="information-technology">Information Technology</option>
                      <option value="electronics">Electronics Engineering</option>
                      <option value="mechanical">Mechanical Engineering</option>
                      <option value="business-admin">Business Administration</option>
                    </>
                  ) : (
                    <>
                      <option value="computer-science">Computer Science Dept.</option>
                      <option value="information-technology">IT Department</option>
                      <option value="electronics">Electronics Dept.</option>
                      <option value="mathematics">Mathematics Dept.</option>
                      <option value="physics">Physics Department</option>
                    </>
                  )}
                </select>
              </div>

              {/* Academic Year (for students) */}
              {userType === "student" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                      Year<span className="text-red-500 ml-1">*</span>
                    </Label>
                    <select className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:text-white dark:focus:border-emerald-400 dark:focus:bg-gray-700/80">
                      <option value="">Year</option>
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                      Semester<span className="text-red-500 ml-1">*</span>
                    </Label>
                    <select className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:text-white dark:focus:border-emerald-400 dark:focus:bg-gray-700/80">
                      <option value="">Sem</option>
                      <option value="1">Sem 1</option>
                      <option value="2">Sem 2</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  Email<span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative">
                  <Input
                    type="email"
                    placeholder={userType === "student" ? "student@college.edu" : "faculty@college.edu"}
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-emerald-400 dark:focus:bg-gray-700/80"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  Phone<span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative">
                  <Input 
                    type="tel" 
                    placeholder="+1 (555) 123-4567"
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-emerald-400 dark:focus:bg-gray-700/80"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  Password<span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative">
                  <Input
                    placeholder="Create password"
                    type={showPassword ? "text" : "password"}
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-emerald-400 dark:focus:bg-gray-700/80"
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

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label className="text-gray-700 dark:text-gray-300 font-semibold">
                  Confirm Password<span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative">
                  <Input
                    placeholder="Confirm password"
                    type={showConfirmPassword ? "text" : "password"}
                    className="w-full px-4 py-3 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-xl focus:border-emerald-500 focus:bg-white/90 transition-all duration-300 dark:bg-gray-700/50 dark:border-gray-600/50 dark:focus:border-emerald-400 dark:focus:bg-gray-700/80"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? (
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

              {/* Terms Agreement */}
              <div className="flex items-start gap-3 pt-2">
                <Checkbox
                  className="w-5 h-5 mt-1 rounded-md"
                  checked={isChecked}
                  onChange={setIsChecked}
                />
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  I agree to the{" "}
                  <Link href="/terms" className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
                    Terms of Service
                  </Link>
                  {" and "}
                  <Link href="/privacy" className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
                    Privacy Policy
                  </Link>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={!isChecked}
                  className="w-full relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/25 disabled:transform-none disabled:hover:scale-100"
                >
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
                  <span className="relative flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Create {userType === "student" ? "Student" : "Faculty"} Account
                  </span>
                </button>
              </div>
            </form>

            {/* Sign In Link */}
            <div className="mt-8 text-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 font-bold hover:underline transition-all"
                >
                  Sign In Here →
                </Link>
              </span>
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
