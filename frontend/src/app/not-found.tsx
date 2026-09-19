"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Home,
  ArrowLeft,
  Search,
  Compass,
  FileQuestion,
  Sparkles,
  AlertCircle,
} from "lucide-react";

const NotFoundPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "700ms" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-400/10 dark:bg-purple-600/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1000ms" }}
        ></div>
      </div>

      {/* Main Content */}
      <Card className="relative border-0 shadow-2xl backdrop-blur-xl overflow-hidden max-w-4xl w-full">
        <div className="p-8 sm:p-12 lg:p-16">
          <div className="flex flex-col items-center text-center space-y-8">
            {/* Animated Icon */}
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative bg-linear-to-br from-blue-500 to-indigo-500 p-6 rounded-full shadow-xl">
                <FileQuestion className="h-16 w-16 sm:h-20 sm:w-20 text-white animate-bounce" />
              </div>
            </div>

            {/* 404 Text */}
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Sparkles
                  className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400"
                  style={{ animation: "spin 8s linear infinite" }}
                />
                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  404
                </h1>
                <Sparkles
                  className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600 dark:text-purple-400"
                  style={{ animation: "spin 8s linear infinite" }}
                />
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white px-4">
                Oops! Page Not Found
              </h2>

              <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto leading-relaxed px-4">
                The page you&apos;re looking for seems to have wandered off into
                the digital wilderness. Don&apos;t worry, we&apos;ll help you
                find your way back!
              </p>
            </div>

            {/* Error Details Card */}
            <div className="w-full max-w-md px-4">
              <div className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 sm:p-6 space-y-3">
                <div className="flex items-center gap-3 text-blue-700 dark:text-blue-300">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <p className="text-sm font-medium">
                    What might have happened?
                  </p>
                </div>
                <ul className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 space-y-2 ml-8">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 dark:text-blue-400 mt-1">
                      •
                    </span>
                    <span>The page may have been moved or deleted</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400 mt-1">
                      •
                    </span>
                    <span>The URL might be incorrect or outdated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 dark:text-purple-400 mt-1">
                      •
                    </span>
                    <span>
                      You might not have permission to access this page
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md px-4">
              <Button
                onClick={() => router.push("/")}
                className="flex-1 h-11 sm:h-12 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all text-sm sm:text-base font-semibold"
              >
                <Home size={18} className="mr-2" />
                Go Home
              </Button>
            </div>

            {/* Additional Help Links */}
            <div className="pt-6 sm:pt-8 border-t border-gray-200 dark:border-gray-700 w-full px-4">
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4">
                Need help finding something?
              </p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                <button
                  onClick={() => router.push("/search")}
                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors text-xs sm:text-sm font-medium"
                >
                  <Search size={14} />
                  Search
                </button>
                <button
                  onClick={() => router.push("/explore")}
                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors text-xs sm:text-sm font-medium"
                >
                  <Compass size={14} />
                  Explore
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Element */}
        <div className="h-20 sm:h-24 lg:h-32 bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex gap-2 sm:gap-3">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-2 w-2 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 animate-pulse"
                  style={{ animationDelay: `${i * 200}ms` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default NotFoundPage;
