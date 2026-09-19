"use client";

import { CarrierGuideResponse } from "@/lib/types";
import axios from "axios";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Lightbulb,
  Loader2,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { utils_service } from "@/app/context/AppContext";
import toast from "react-hot-toast";

const CareerGuide = () => {
  const [open, setOpen] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [currentSkill, setCurrentSkill] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<CarrierGuideResponse | null>(null);

  const addSkill = () => {
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()]);
      setCurrentSkill("");
    }
  };

  const removeSkills = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addSkill();
    }
  };

  const getCareerGuidance = async () => {
    if (!skills || skills.length === 0) {
      toast.error("Please select at least one skill");
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post(`${utils_service}/api/utils/carrier`, {
        skills,
      });

      console.log(data);

      setResponse(data);
      toast.success("Career guidance generated successfully!");
    } catch (error: unknown) {
      let message = "Something went wrong";

      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || error.message;
      } else if (error instanceof Error) {
        message = error.message;
      }

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const resetDialog = () => {
    setSkills([]);
    setCurrentSkill("");
    setResponse(null);
    setOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                border bg-blue-50 dark:bg-blue-950 mb-4"
        >
          <Sparkles size={16} className="text-blue-600" />
          <span className="text-sm font-medium">
            AI-Powered Carrier Guidances
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Discover Your Carrier Path
        </h2>
        <p className="text-lg opacity-70 max-w-2xl mx-auto mb-8">
          Get personalized job recommendation and learning roadmaps based on
          your skills
        </p>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2 h-12 px-8">
              <Sparkles size={18} />
              Get Career Guidance
              <ArrowRight size={18} />
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl">
            {!response ? (
              <>
                <DialogHeader className="space-y-3">
                  <DialogTitle className="text-3xl font-semibold flex items-center gap-2">
                    <Sparkles className="text-blue-600" />
                    Tell us about your skills
                  </DialogTitle>

                  <DialogDescription className="text-base">
                    Add your technical skills to receive personalized career
                    recommendations.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                  {/* Add Skill Input */}
                  <div className="space-y-2">
                    <Label htmlFor="skill" className="text-sm font-bold">
                      Add Skill
                    </Label>

                    <div className="flex items-center gap-2">
                      <Input
                        id="skill"
                        placeholder="e.g., React, Node.js, Python..."
                        value={currentSkill}
                        onChange={(e) => setCurrentSkill(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="h-11"
                      />
                      <Button
                        onClick={addSkill}
                        variant="default"
                        className="h-11 px-6"
                      >
                        Add
                      </Button>
                    </div>
                  </div>

                  {/* Skills List */}
                  {skills.length > 0 && (
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Your skills ({skills.length})
                      </Label>

                      <div className="flex flex-wrap gap-2">
                        {skills.map((s) => (
                          <div
                            key={s}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 border border-blue-300/40"
                          >
                            <span className="text-sm font-medium">{s}</span>

                            <button
                              onClick={() => removeSkills(s)}
                              className="h-5 w-5 rounded-full flex items-center justify-center bg-red-500 text-white hover:bg-red-600 transition"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Generate Guidance Button */}
                  <div className="pt-4">
                    <Button
                      onClick={getCareerGuidance}
                      className="w-full h-12 text-lg gap-2"
                      disabled={loading || skills.length === 0}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" size={18} />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles size={18} />
                          Generate Career Guidance
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <DialogHeader className="pb-2">
                  <DialogTitle className="text-2xl font-semibold flex items-center gap-2">
                    <Target className="text-blue-600" />
                    Your Personalized Career Guide
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-8 py-4">
                  {/* Summary Card */}
                  <div className="p-5 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Lightbulb
                        size={22}
                        className="text-blue-600 mt-1 shrink-0"
                      />
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          Career Summary
                        </h3>
                        <p className="text-sm leading-relaxed opacity-90">
                          {response.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Recommended Career Paths */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Briefcase size={22} className="text-blue-600" />
                      Recommended Career Paths
                    </h3>

                    <div className="space-y-4">
                      {response.jobOptions.map((job, index) => (
                        <div
                          key={index}
                          className="p-5 rounded-xl border bg-white dark:bg-neutral-900 shadow-sm hover:shadow-md transition"
                        >
                          <h4 className="font-bold text-lg mb-2">
                            {job.title}
                          </h4>

                          <div className="space-y-2 text-sm">
                            <p>
                              <span className="font-medium opacity-70">
                                Responsibilities:{" "}
                              </span>
                              <span className="opacity-80">
                                {job.responsibilities}
                              </span>
                            </p>

                            <p>
                              <span className="font-medium opacity-70">
                                Why this role:{" "}
                              </span>
                              <span className="opacity-80">{job.why}</span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills to Learn */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <TrendingUp size={22} className="text-blue-600" />
                      Skills to Enhance Your Career
                    </h3>

                    <div className="space-y-6">
                      {response.skillsToLearn.map((category, index) => (
                        <div key={index} className="space-y-3">
                          <h4 className="font-semibold text-lg text-blue-600">
                            {category.category}
                          </h4>

                          <div className="grid md:grid-cols-1 gap-4">
                            {category.skills.map((skill, sindex) => (
                              <div
                                key={sindex}
                                className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800 border shadow-sm"
                              >
                                <p className="font-bold text-base mb-1">
                                  {skill.title}
                                </p>

                                <p className="text-xs opacity-80 mb-1">
                                  <span className="font-medium">Why: </span>
                                  {skill.why}
                                </p>

                                <p className="text-xs opacity-80">
                                  <span className="font-medium">How: </span>
                                  {skill.how}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learning Approach */}
                  <div className="p-5 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <BookOpen size={22} className="text-blue-600" />
                      {response.learningApproach.title}
                    </h3>

                    <ul className="space-y-2">
                      {response.learningApproach.points.map((point, index) => (
                        <li
                          key={index}
                          className="text-sm flex items-start gap-2"
                        >
                          <span className="text-blue-600 mt-1">•</span>
                          <span
                            className="opacity-90 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: point }}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Reset Button */}
                  <Button
                    onClick={resetDialog}
                    variant="outline"
                    className="w-full h-12 text-base font-medium"
                  >
                    Start New Analysis
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default CareerGuide;
