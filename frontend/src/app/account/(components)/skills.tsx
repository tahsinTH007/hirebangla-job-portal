"use client";

import { useAppData } from "@/app/context/AppContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AccountProps } from "@/lib/types";
import { Award, Plus, Sparkles, X, CheckCircle2 } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";

const Skills: React.FC<AccountProps> = ({ user, isYourAccount }) => {
  const { addSkill, btnLoading, removeSkill } = useAppData();
  const [skill, setSkill] = useState("");

  const addSkillHandler = () => {
    if (!skill.trim()) {
      toast.error("Please enter a skill");
      return;
    }
    addSkill(skill, setSkill);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addSkillHandler();
    }
  };

  const removeSkillHandler = (skillToRemove: string) => {
    if (confirm(`Are you sure you want to remove ${skillToRemove}?`)) {
      removeSkill(skillToRemove);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-6">
      <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden">
        {/* Header Section */}
        <CardHeader className="space-y-4 py-6 bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-linear-to-br from-blue-500 to-indigo-500 shadow-lg">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                  {isYourAccount ? "Your Skills" : "Skills & Expertise"}
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {isYourAccount
                    ? "Showcase your expertise and technical abilities"
                    : "Professional skills and capabilities"}
                </CardDescription>
              </div>
            </div>
            {isYourAccount && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" />
                <span>{user.skills?.length || 0} Skills</span>
              </div>
            )}
          </div>

          {/* Add Skill Input - Only for owner */}
          {isYourAccount && (
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="relative flex-1">
                <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
                <Input
                  type="text"
                  placeholder="e.g., React, Node.js, Python, UI/UX Design..."
                  className="pl-10 h-11 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
              </div>
              <Button
                onClick={addSkillHandler}
                disabled={!skill.trim() || btnLoading}
                className="h-11 gap-2 px-6 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 dark:shadow-blue-900/30"
              >
                {btnLoading ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5" />
                    Add Skill
                  </>
                )}
              </Button>
            </div>
          )}
        </CardHeader>

        {/* Skills Display */}
        <CardContent className="p-6">
          {user.skills && user.skills.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {user.skills.map((skillItem, index) => (
                <div
                  key={index}
                  className="group relative bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-purple-950/40 border border-blue-200/50 dark:border-blue-700/50 rounded-xl p-4 hover:shadow-lg hover:shadow-blue-500/20 dark:hover:shadow-blue-900/30 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Decorative gradient orb */}
                  <div className="absolute top-0 right-0 w-12 h-12 bg-linear-to-br from-blue-400/20 to-indigo-400/20 dark:from-blue-600/20 dark:to-indigo-600/20 rounded-bl-full blur-xl" />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-gray-900 dark:text-white truncate flex-1">
                      {skillItem}
                    </span>

                    {isYourAccount && (
                      <button
                        onClick={() => removeSkillHandler(skillItem)}
                        className="shrink-0 w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-200 dark:hover:bg-red-900/60 hover:scale-110"
                        aria-label={`Remove ${skillItem}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Skill level indicator (decorative) */}
                  <div className="mt-3 flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="h-1 flex-1 rounded-full bg-linear-to-r from-blue-400 to-indigo-400 dark:from-blue-500 dark:to-indigo-500 opacity-60"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-18 h-18 rounded-full bg-linear-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 mb-4">
                <Award className="h-9 w-9 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {isYourAccount ? "No skills added yet" : "No skills listed"}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                {isYourAccount
                  ? "Start adding your skills to showcase your expertise to potential employers"
                  : "This user hasn't added any skills yet"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Skills;
