import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Users, CheckCircle2 } from "lucide-react";

const PrivacyPolicyPage = () => {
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
            <div className="p-3 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
              <Shield className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Privacy Policy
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
                HireBangla (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
                is committed to protecting your privacy. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your
                information when you use our job portal platform. Please read
                this policy carefully.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                2. Information We Collect
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Personal Information
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-2">
                    We collect information you provide directly, including:
                  </p>
                  <ul className="space-y-2 ml-6">
                    <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                      <span>Name, email address, phone number</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                      <span>
                        Professional information (resume, work history, skills)
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                      <span>Company information (for employers)</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                      <span>Profile photos and other uploaded documents</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Automatically Collected Information
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    We automatically collect certain information, including IP
                    address, browser type, device information, usage data, and
                    cookies.
                  </p>
                </div>
              </div>
            </section>

            {/* How We Use Your Information */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                3. How We Use Your Information
              </h2>
              <div className="bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-600 dark:border-indigo-400 p-4 rounded-r-lg">
                <p className="text-gray-900 dark:text-white font-semibold mb-2">
                  We use your information to:
                </p>
                <ul className="space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                  <li>• Provide and maintain our services</li>
                  <li>• Match job seekers with relevant opportunities</li>
                  <li>
                    • Enable communication between employers and candidates
                  </li>
                  <li>
                    • Send notifications about applications and job matches
                  </li>
                  <li>• Improve and personalize user experience</li>
                  <li>• Prevent fraud and enhance security</li>
                  <li>• Comply with legal obligations</li>
                  <li>• Send marketing communications (with your consent)</li>
                </ul>
              </div>
            </section>

            {/* Information Sharing */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                4. How We Share Your Information
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                We may share your information in the following circumstances:
              </p>
              <ul className="space-y-3">
                <li className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    With Employers:
                  </span>{" "}
                  When you apply for jobs, your profile and application
                  materials are shared with the relevant employer.
                </li>
                <li className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Service Providers:
                  </span>{" "}
                  We share information with third-party vendors who help us
                  operate the platform.
                </li>
                <li className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Legal Requirements:
                  </span>{" "}
                  We may disclose information to comply with laws, regulations,
                  or legal processes.
                </li>
                <li className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Business Transfers:
                  </span>{" "}
                  In connection with mergers, acquisitions, or asset sales.
                </li>
              </ul>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                5. Data Security
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We implement appropriate technical and organizational measures
                to protect your personal information. However, no method of
                transmission over the internet is 100% secure. We use
                encryption, secure servers, and access controls to safeguard
                your data.
              </p>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                6. Your Privacy Rights
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                  <span>Access and review your personal information</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                  <span>Correct inaccurate or incomplete information</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                  <span>Request deletion of your account and data</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                  <span>Opt-out of marketing communications</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                  <span>Export your data in a portable format</span>
                </li>
              </ul>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                7. Cookies and Tracking
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We use cookies and similar tracking technologies to enhance your
                experience, analyze usage patterns, and personalize content. You
                can control cookie preferences through your browser settings,
                though some features may not function properly if cookies are
                disabled.
              </p>
            </section>

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                8. Data Retention
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We retain your personal information for as long as necessary to
                provide our services and fulfill the purposes outlined in this
                policy. When you delete your account, we will delete or
                anonymize your information, except where we are required to
                retain it for legal compliance.
              </p>
            </section>

            {/* Children's Privacy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                9. Children&apos;s Privacy
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                HireBangla is not intended for users under the age of 18. We do
                not knowingly collect personal information from children. If you
                believe we have collected information from a child, please
                contact us immediately.
              </p>
            </section>

            {/* Changes to Policy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                10. Changes to This Privacy Policy
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We may update this Privacy Policy from time to time. We will
                notify you of significant changes by posting the new policy on
                this page and updating the &quot;Last updated&quot; date. Your
                continued use of HireBangla constitutes acceptance of the
                updated policy.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                11. Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                If you have questions about this Privacy Policy or how we handle
                your data, please contact us:
              </p>
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <p className="text-gray-900 dark:text-white font-medium">
                  Email: privacy@hirebangla.com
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

export default PrivacyPolicyPage;
