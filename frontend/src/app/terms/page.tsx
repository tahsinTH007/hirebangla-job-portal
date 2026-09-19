import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, CheckCircle2, AlertCircle } from "lucide-react";

const TermsOfServicePage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-6 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Terms of Service
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Last updated: December 13, 2025
              </p>
            </div>
          </div>
        </div>

        {/* Content Card */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
          <CardContent className="p-8 space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                1. Introduction
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Welcome to HireBangla. These Terms of Service
                (&quot;Terms&quot;) govern your use of our job portal platform.
                By accessing or using HireBangla, you agree to be bound by these
                Terms. If you do not agree to these Terms, please do not use our
                services.
              </p>
            </section>

            {/* Account Registration */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                2. Account Registration
              </h2>
              <div className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  To use certain features of HireBangla, you must register for
                  an account. You agree to:
                </p>
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <span>
                      Provide accurate, current, and complete information during
                      registration
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <span>
                      Maintain and update your information to keep it accurate
                      and current
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <span>
                      Maintain the security and confidentiality of your password
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <span>
                      Accept responsibility for all activities under your
                      account
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* User Responsibilities */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                3. User Responsibilities
              </h2>
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600 dark:border-blue-400 p-4 rounded-r-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-900 dark:text-white font-semibold mb-2">
                      You agree NOT to:
                    </p>
                    <ul className="space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                      <li>
                        • Post false, misleading, or fraudulent job listings or
                        profiles
                      </li>
                      <li>
                        • Use the platform for any illegal or unauthorized
                        purposes
                      </li>
                      <li>• Harass, abuse, or harm other users</li>
                      <li>• Scrape or collect data without authorization</li>
                      <li>• Upload viruses or malicious code</li>
                      <li>• Impersonate others or create fake accounts</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Job Seekers */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                4. Job Seekers
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                As a job seeker, you represent that:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    •
                  </span>
                  <span>
                    All information in your profile and resume is accurate and
                    truthful
                  </span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    •
                  </span>
                  <span>
                    You have the right to share any documents you upload
                  </span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    •
                  </span>
                  <span>
                    You will conduct yourself professionally in all interactions
                  </span>
                </li>
              </ul>
            </section>

            {/* Employers */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                5. Employers
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                As an employer, you agree to:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    •
                  </span>
                  <span>Post only legitimate job opportunities</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    •
                  </span>
                  <span>
                    Comply with all applicable employment laws and regulations
                  </span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    •
                  </span>
                  <span>
                    Not discriminate based on protected characteristics
                  </span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">
                    •
                  </span>
                  <span>
                    Handle candidate information responsibly and confidentially
                  </span>
                </li>
              </ul>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                6. Intellectual Property
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                HireBangla and its content, features, and functionality are
                owned by HireBangla and are protected by copyright, trademark,
                and other intellectual property laws. You retain ownership of
                content you submit, but grant HireBangla a license to use,
                display, and distribute such content on the platform.
              </p>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                7. Termination
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We reserve the right to suspend or terminate your account at any
                time, with or without notice, for violations of these Terms or
                for any other reason. You may also terminate your account at any
                time by contacting us.
              </p>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                8. Limitation of Liability
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                HireBangla is provided &quot;as is&quot; without warranties of
                any kind. We are not responsible for the accuracy of job
                listings or user profiles. We are not liable for any damages
                arising from your use of the platform, including but not limited
                to lost profits, data loss, or employment-related disputes.
              </p>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                9. Changes to Terms
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We may modify these Terms at any time. We will notify users of
                significant changes via email or platform notification. Your
                continued use of HireBangla after changes constitutes acceptance
                of the modified Terms.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                10. Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If you have questions about these Terms, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <p className="text-gray-900 dark:text-white font-medium">
                  Email: support@hirebangla.com
                </p>
                <p className="text-gray-900 dark:text-white font-medium">
                  Address: Dhaka, Bangladesh
                </p>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
