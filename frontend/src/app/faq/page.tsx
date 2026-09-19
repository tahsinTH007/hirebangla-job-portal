"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  HelpCircle,
  ChevronDown,
  Search,
  Users,
  Briefcase,
  FileText,
  DollarSign,
  Shield,
  Mail,
} from "lucide-react";

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqCategories = [
    {
      icon: Users,
      title: "General",
      color: "blue",
      faqs: [
        {
          question: "What is HireBangla?",
          answer:
            "HireBangla is a comprehensive job portal platform connecting job seekers with employers across Bangladesh. We provide tools for creating professional profiles, posting jobs, and managing applications efficiently.",
        },
        {
          question: "Is HireBangla free to use?",
          answer:
            "Yes! Creating an account and searching for jobs is completely free for job seekers. Employers can post a limited number of jobs for free, with premium plans available for additional features and unlimited postings.",
        },
        {
          question: "How do I create an account?",
          answer:
            "Click the 'Register' button on our homepage and choose whether you're a job seeker or employer. Fill in your basic information, verify your email, and you're ready to start using HireBangla!",
        },
        {
          question: "Can I have both a job seeker and employer account?",
          answer:
            "Currently, each email address can be registered as either a job seeker or employer. If you need both types of access, please use different email addresses for each account type.",
        },
      ],
    },
    {
      icon: Briefcase,
      title: "For Job Seekers",
      color: "indigo",
      faqs: [
        {
          question: "How do I search for jobs?",
          answer:
            "Navigate to the 'Jobs' page and use our advanced search filters. You can filter by location, industry, job type, salary range, and experience level. Save your searches to receive notifications about new matching opportunities.",
        },
        {
          question: "How do I apply for a job?",
          answer:
            "Once you find a job that interests you, click on the job listing and select 'Apply Now'. Your profile information and resume will be submitted to the employer. Make sure your profile is complete before applying!",
        },
        {
          question: "Can I upload multiple resumes?",
          answer:
            "Currently, you can upload one primary resume to your profile. However, you can update your resume at any time. We recommend keeping your resume current and tailored to the types of positions you're seeking.",
        },
        {
          question: "How do I track my applications?",
          answer:
            "Go to your dashboard to view all your submitted applications. You can see the status of each application (pending, reviewed, shortlisted, rejected) and receive notifications when employers update your application status.",
        },
        {
          question: "What should I include in my profile?",
          answer:
            "A complete profile includes your professional summary, work experience, education, skills, certifications, and an updated resume. Profiles with professional photos and detailed information receive 60% more views from employers.",
        },
      ],
    },
    {
      icon: Users,
      title: "For Employers",
      color: "purple",
      faqs: [
        {
          question: "How do I post a job?",
          answer:
            "After logging in as an employer, navigate to your dashboard and click 'Post New Job'. Fill in the job details including title, description, requirements, salary range, and location. Review and publish your listing.",
        },
        {
          question: "How long does my job posting stay active?",
          answer:
            "Standard job postings remain active for 30 days. You can extend, pause, or close a posting at any time from your employer dashboard. Premium members can keep postings active for up to 90 days.",
        },
        {
          question: "Can I edit a job posting after publishing?",
          answer:
            "Yes, you can edit job postings at any time. Simply go to your active listings, select the job you want to modify, and update the information. Changes are reflected immediately on the platform.",
        },
        {
          question: "How do I review applications?",
          answer:
            "Access all applications through your employer dashboard. You can filter candidates by qualifications, sort by application date, view full profiles and resumes, and update application statuses to organize your hiring process.",
        },
        {
          question: "Can I contact candidates directly?",
          answer:
            "Yes! Once a candidate applies to your job, you can message them directly through our platform. We recommend using our messaging system to maintain professional communication records.",
        },
      ],
    },
    {
      icon: FileText,
      title: "Profile & Resume",
      color: "green",
      faqs: [
        {
          question: "What format should my resume be in?",
          answer:
            "We accept PDF format for resumes. PDFs maintain formatting across all devices and are the preferred format by employers. Ensure your resume is less than 5MB in size.",
        },
        {
          question: "How do I make my profile stand out?",
          answer:
            "Complete all sections of your profile, add a professional photo, list relevant skills, include detailed work experience, and keep your information updated. Use keywords that match your target jobs.",
        },
        {
          question: "Can I make my profile private?",
          answer:
            "Yes, you can control your profile visibility settings. Options include fully public, visible only to employers where you've applied, or private. Adjust these settings in your account preferences.",
        },
      ],
    },
    {
      icon: DollarSign,
      title: "Pricing & Plans",
      color: "amber",
      faqs: [
        {
          question: "What are the premium features for employers?",
          answer:
            "Premium employer accounts include unlimited job postings, featured listings that appear at the top of search results, advanced analytics, priority support, and extended job posting duration up to 90 days.",
        },
        {
          question: "Do job seekers need to pay for anything?",
          answer:
            "No, all features for job seekers are completely free, including unlimited job applications, profile creation, resume uploads, and access to our full job database.",
        },
      ],
    },
    {
      icon: Shield,
      title: "Security & Privacy",
      color: "red",
      faqs: [
        {
          question: "Is my personal information secure?",
          answer:
            "Yes, we use industry-standard encryption and security measures to protect your data. We never share your personal information without your consent. Review our Privacy Policy for detailed information.",
        },
        {
          question: "How do I report a fraudulent job posting?",
          answer:
            "If you encounter a suspicious job listing, click the 'Report' button on the job page. Our team reviews all reports within 24 hours and takes appropriate action to maintain platform integrity.",
        },
      ],
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const allFAQs = faqCategories.flatMap((category, catIndex) =>
    category.faqs.map((faq, faqIndex) => ({
      ...faq,
      category: category.title,
      icon: category.icon,
      color: category.color,
      globalIndex: catIndex * 100 + faqIndex,
    }))
  );

  const filteredFAQs = searchQuery
    ? allFAQs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allFAQs;

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> =
      {
        blue: {
          bg: "bg-blue-100 dark:bg-blue-900/30",
          text: "text-blue-600 dark:text-blue-400",
          border: "border-blue-200 dark:border-blue-800",
        },
        indigo: {
          bg: "bg-indigo-100 dark:bg-indigo-900/30",
          text: "text-indigo-600 dark:text-indigo-400",
          border: "border-indigo-200 dark:border-indigo-800",
        },
        purple: {
          bg: "bg-purple-100 dark:bg-purple-900/30",
          text: "text-purple-600 dark:text-purple-400",
          border: "border-purple-200 dark:border-purple-800",
        },
        green: {
          bg: "bg-green-100 dark:bg-green-900/30",
          text: "text-green-600 dark:text-green-400",
          border: "border-green-200 dark:border-green-800",
        },
        amber: {
          bg: "bg-amber-100 dark:bg-amber-900/30",
          text: "text-amber-600 dark:text-amber-400",
          border: "border-amber-200 dark:border-amber-800",
        },
        red: {
          bg: "bg-red-100 dark:bg-red-900/30",
          text: "text-red-600 dark:text-red-400",
          border: "border-red-200 dark:border-red-800",
        },
      };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-6 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-blue-500 to-indigo-500 mb-4 shadow-lg">
              <HelpCircle className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Find answers to common questions about HireBangla. Can&apos;t find
              what you&apos;re looking for? Contact our support team.
            </p>
          </div>

          {/* Search Bar */}
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
                <Input
                  type="text"
                  placeholder="Search for answers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700 text-base"
                />
              </div>
              {searchQuery && (
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                  Found {filteredFAQs.length} result
                  {filteredFAQs.length !== 1 ? "s" : ""} for &quot;{searchQuery}
                  &quot;
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFAQs.map((faq) => {
            const colors = getColorClasses(faq.color);
            const Icon = faq.icon;

            return (
              <Card
                key={faq.globalIndex}
                className="border-0 shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.globalIndex)}
                  className="w-full text-left p-6 flex items-start gap-4 hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <div
                    className={`shrink-0 w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}
                  >
                    <Icon className={`h-5 w-5 ${colors.text}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className={`text-xs font-medium ${colors.text} mb-1 block`}
                        >
                          {faq.category}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`shrink-0 h-5 w-5 text-gray-400 dark:text-gray-500 transition-transform duration-300 ${
                          openIndex === faq.globalIndex ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === faq.globalIndex ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div
                    className={`px-6 pb-6 pl-20 border-l-4 ${colors.border} ml-6`}
                  >
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredFAQs.length === 0 && (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                <Search className="h-8 w-8 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No results found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                We couldn&apos;t find any FAQs matching your search. Try
                different keywords or browse all questions.
              </p>
              <Button
                onClick={() => setSearchQuery("")}
                className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                Clear Search
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Contact Section */}
        <Card className="mt-12 border-0 shadow-xl bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 backdrop-blur-xl">
          <CardContent className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-linear-to-br from-blue-500 to-indigo-500 mb-4">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Still have questions?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              Can&apos;t find the answer you&apos;re looking for? Our support
              team is here to help you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
                  Contact Support
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="border-2">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FAQPage;
