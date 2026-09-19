"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "../ui/button";
import {
  Briefcase,
  FileText,
  Headset,
  Home,
  Info,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ModeToggle } from "../mood-toggle";
import { useAppData } from "@/app/context/AppContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { isAuth, user, loading, logoutUser } =
    useAppData();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const logoutHandler = () => {
    logoutUser();
  };

  return (
    <nav className="z-50 sticky top-0 bg-slate-50/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-md shadow-sm">
      {/* Decorative Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-slate-400 dark:via-slate-600 to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-14 lg:px-24">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href={"/"} className="flex items-baseline gap-1 group">
              <div className="text-2xl font-bold tracking-tight transition-transform group-hover:scale-105">
                <span className="text-slate-900 dark:text-slate-100">Hire</span>
                <span className="text-slate-600 dark:text-slate-400">
                  Bangla
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link href={"/"}>
              <Button
                variant={"ghost"}
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Home size={16} /> Home
              </Button>
            </Link>

            <Link href={"/jobs"}>
              <Button
                variant={"ghost"}
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Briefcase size={16} /> Jobs
              </Button>
            </Link>

            <Link href={"/about"}>
              <Button
                variant={"ghost"}
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Info size={16} /> About
              </Button>
            </Link>

            <Link href={"/contact"}>
              <Button
                variant={"ghost"}
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Headset size={16} /> Contact
              </Button>
            </Link>
          </div>

          {/* Right side action  */}
          <div className="hidden md:flex items-center gap-3">
            {loading ? null : isAuth ? (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    className="p-0 hover:bg-transparent focus-visible:ring-0"
                  >
                    <Avatar className="h-9 w-9 ring-2 ring-offset-2 ring-offset-background ring-slate-300 dark:ring-slate-700 cursor-pointer hover:ring-slate-400 dark:hover:ring-slate-600 transition-all">
                      <AvatarImage
                        src={user?.profile_pic || ""}
                        alt={user?.name || "User"}
                      />
                      <AvatarFallback className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </PopoverTrigger>

                <PopoverContent
                  className="w-60 p-0 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  align="end"
                >
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 rounded-t-xl">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {user?.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {user?.email}
                    </p>
                  </div>

                  <div className="p-2">
                    <Link href="/account">
                      <Button
                        variant="ghost"
                        className="w-full justify-start gap-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition"
                      >
                        <User size={16} />
                        My Profile
                      </Button>
                    </Link>

                    {user && user.role === "jobseeker" && (
                      <Link href="/my-applications">
                        <Button
                          variant="ghost"
                          className="w-full justify-start gap-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition"
                        >
                          <FileText size={16} />
                          My Applications
                        </Button>
                      </Link>
                    )}

                    <Link href={"/"}>
                      <Button
                        variant="ghost"
                        onClick={logoutHandler}
                        className="w-full justify-start gap-2 mt-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition text-red-600 dark:text-red-400"
                      >
                        <LogOut size={16} />
                        Logout
                      </Button>
                    </Link>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <Link href="/login">
                <Button className="gap-2 bg-slate-700 hover:bg-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 text-white transition-colors">
                  <User size={16} />
                  Sign In
                </Button>
              </Link>
            )}

            <ModeToggle />
          </div>

          {/* mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <ModeToggle />

            <Button
              variant="ghost"
              onClick={toggleMenu}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile view */}
      <div
        className={`md:hidden border-t border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } `}
      >
        <div className="px-3 py-3 space-y-1 bg-slate-50/95 dark:bg-slate-900/95 backdrop-blur-md">
          <Link href={"/"} onClick={toggleMenu}>
            <Button
              variant={"ghost"}
              className="w-full justify-start gap-3 h-11 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <Home size={16} /> Home
            </Button>
          </Link>

          <Link href={"/jobs"} onClick={toggleMenu}>
            <Button
              variant={"ghost"}
              className="w-full justify-start gap-3 h-11 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <Briefcase size={16} /> Jobs
            </Button>
          </Link>

          <Link href={"/about"} onClick={toggleMenu}>
            <Button
              variant={"ghost"}
              className="w-full justify-start gap-3 h-11 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <Info size={16} /> About
            </Button>
          </Link>

          <Link href={"/contact"} onClick={toggleMenu}>
            <Button
              variant={"ghost"}
              className="w-full justify-start gap-3 h-11 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <Headset size={16} /> Contact
            </Button>
          </Link>

          {isAuth ? (
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <Link href="/account" onClick={toggleMenu}>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-11 text-[15px] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <User size={18} />
                  My Profile
                </Button>
              </Link>

              {user && user.role === "jobseeker" && (
                <Link href="/my-applications" onClick={toggleMenu}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-11 text-[15px] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <FileText size={16} />
                    My Applications
                  </Button>
                </Link>
              )}

              <Button
                variant="ghost"
                className="w-full justify-start gap-3 h-11 text-[15px] text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                onClick={() => {
                  logoutHandler();
                  toggleMenu();
                }}
              >
                <LogOut size={18} />
                Logout
              </Button>
            </div>
          ) : (
            <Link href={"/login"} onClick={toggleMenu}>
              <Button className="w-full justify-start gap-3 h-11 mt-3 text-[15px] bg-slate-700 hover:bg-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 text-white">
                <User size={18} />
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
