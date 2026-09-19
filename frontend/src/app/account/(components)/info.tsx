import { useAppData } from "@/app/context/AppContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AccountProps } from "@/lib/types";
import {
  Briefcase,
  Camera,
  Edit,
  FileText,
  Mail,
  Phone,
  User,
  Download,
  Upload,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import React, { ChangeEvent, useRef, useState } from "react";
import toast from "react-hot-toast";

const Info: React.FC<AccountProps> = ({ user, isYourAccount }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const editRef = useRef<HTMLButtonElement | null>(null);
  const resumeRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [bio, setBio] = useState("");

  const { updateProfilePic, updateResume, btnLoading, updateUser } =
    useAppData();

  const handleClick = () => {
    inputRef.current?.click();
  };

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      updateProfilePic(formData);
    }
  };

  const handleEditClick = () => {
    editRef.current?.click();
    setName(user.name);
    setPhoneNumber(user.phone_number);
    setBio(user.bio || "");
  };

  const updateProfileHandler = () => {
    updateUser(name, phoneNumber, bio);
  };

  const handleResumeClick = () => {
    resumeRef.current?.click();
  };

  const changeResume = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.type !== "application/pdf") {
        toast.error("Please upload PDF file");
        return;
      }
      const formData = new FormData();
      formData.append("file", file);
      updateResume(formData);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br py-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Profile Header Card */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden">
          {/* Cover Image with Gradient */}
          <div className="h-48 sm:h-56 bg-linear-to-br from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-800 dark:via-indigo-800 dark:to-purple-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          <CardContent className="relative px-6 sm:px-8 pb-8">
            {/* Avatar Section */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 -mt-20 sm:-mt-16">
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
                  <Avatar className="relative w-32 h-32 sm:w-40 sm:h-40 border-4 border-white dark:border-gray-900 shadow-xl">
                    <AvatarImage
                      src={user?.profile_pic || ""}
                      alt={user?.name || "User"}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-linear-to-br from-blue-600 to-indigo-600 text-white font-bold text-4xl sm:text-5xl">
                      {user?.name
                        ?.split(" ")
                        .map((word) => word.charAt(0))
                        .join("")
                        .toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>

                  {isYourAccount && (
                    <>
                      <Button
                        size="icon"
                        onClick={handleClick}
                        className="absolute bottom-2 right-2 rounded-full h-10 w-10 shadow-lg bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 border-2 border-white dark:border-gray-900"
                      >
                        <Camera size={18} />
                      </Button>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        ref={inputRef}
                        onChange={changeHandler}
                      />
                    </>
                  )}
                </div>

                {/* Name and Role */}
                <div className="text-center sm:text-left space-y-2 mb-4 sm:mb-0">
                  <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                      {user.name}
                    </h1>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium">
                    <Briefcase size={16} />
                    <span className="capitalize">{user.role}</span>
                  </div>
                </div>
              </div>

              {/* Action Button (optional) */}
              {isYourAccount && (
                <Button
                  onClick={handleEditClick}
                  className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hidden sm:flex"
                >
                  <Edit size={16} className="mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* About Section */}
        {user.role === "jobseeker" && user.bio && (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  About
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {user.bio}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Contact Information */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
          <CardContent className="p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Contact Information
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Email Card */}
              <div className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-linear-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-5 hover:shadow-lg transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-700">
                <div className="flex items-center gap-4">
                  <div className="shrink-0 h-12 w-12 rounded-full bg-linear-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Email Address
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-linear-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-5 hover:shadow-lg transition-all duration-200 hover:border-indigo-300 dark:hover:border-indigo-700">
                <div className="flex items-center gap-4">
                  <div className="shrink-0 h-12 w-12 rounded-full bg-linear-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Phone Number
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {user.phone_number}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resume Section */}
        {user.role === "jobseeker" && user.resume && (
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                  <FileText className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Resume
                </h2>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-linear-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 hover:shadow-lg transition-all duration-200">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="shrink-0 h-14 w-14 rounded-xl bg-linear-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg">
                      <FileText size={24} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                        Resume Document
                      </p>
                      <Link
                        href={user.resume}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        target="_blank"
                      >
                        <Download size={14} />
                        View Resume PDF
                      </Link>
                    </div>
                  </div>

                  {isYourAccount && (
                    <div className="flex gap-2">
                      <Button
                        onClick={handleResumeClick}
                        className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                      >
                        <Upload size={16} className="mr-2" />
                        Update Resume
                      </Button>
                      <input
                        type="file"
                        ref={resumeRef}
                        className="hidden"
                        accept="application/pdf"
                        onChange={changeResume}
                      />
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Edit Profile Dialog */}
      <Dialog>
        <DialogTrigger asChild>
          <Button ref={editRef} variant="outline" className="hidden">
            Edit Profile
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px] bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-0 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Edit className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              Edit Profile
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-5 py-4">
            {/* Name Field */}
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2"
              >
                <User size={16} className="text-blue-600 dark:text-blue-400" />
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your name"
                className="h-11 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
              <Label
                htmlFor="phone"
                className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2"
              >
                <Phone
                  size={16}
                  className="text-indigo-600 dark:text-indigo-400"
                />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                className="h-11 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            {/* Bio Field for Job Seekers */}
            {user.role === "jobseeker" && (
              <div className="space-y-2">
                <Label
                  htmlFor="bio"
                  className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2"
                >
                  <FileText
                    size={16}
                    className="text-purple-600 dark:text-purple-400"
                  />
                  Bio
                </Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself..."
                  className="min-h-[100px] bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700 resize-none"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="submit"
              disabled={btnLoading}
              onClick={updateProfileHandler}
              className="w-full h-11 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg"
            >
              {btnLoading ? (
                <span className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Saving Changes...
                </span>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Info;
