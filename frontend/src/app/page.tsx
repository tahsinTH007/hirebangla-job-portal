"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Hero from "@/components/home/hero";
import JobSearch from "@/components/home/job-search";
import Categories from "@/components/home/categories";
import LatestJobs from "@/components/home/latest-jobs";
import HowItWorks from "@/components/home/how-it-works";
import CareerGuide from "@/components/home/career-guide";
import ResumeAnalyzer from "@/components/resume/resume-analyser";
import Features from "@/components/home/features";
import Testimonials from "@/components/home/testimonials";
import FaqPreview from "@/components/home/faq-preview";
import Cta from "@/components/home/cta";
import Loading from "@/components/loading/loading";
import { job_service, useAppData } from "./context/AppContext";
import { Job } from "@/lib/types";

const Home = () => {
  const { loading } = useAppData();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobsLoading, setJobsLoading] = useState(true);

  // Active jobs are shared by the category counts and the latest-jobs grid.
  // A failure here (e.g. job service offline) just leaves the sections empty.
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await axios.get<Job[]>(`${job_service}/api/job/all`);
        setJobs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log(error);
      } finally {
        setJobsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <Loading />;
  }
  return (
    <div>
      <Hero />
      <JobSearch />
      <Categories jobs={jobs} />
      <LatestJobs jobs={jobs} loading={jobsLoading} />
      <HowItWorks />
      <CareerGuide />
      <ResumeAnalyzer />
      <Features />
      <Testimonials />
      <FaqPreview />
      <Cta />
    </div>
  );
};

export default Home;
