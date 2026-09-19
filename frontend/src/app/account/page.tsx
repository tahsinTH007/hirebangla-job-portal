"use client";
import React, { useEffect } from "react";
import { useAppData } from "../context/AppContext";
import Loading from "@/components/loading/loading";
import Info from "./(components)/info";
import Skills from "./(components)/skills";
import CompanyPage from "./(components)/company";
import { useRouter } from "next/navigation";

const Account = () => {
  const { isAuth, user, loading } = useAppData();

  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuth) {
      router.push("/login");
    }
  }, [isAuth, loading, router]);

  if (loading) return <Loading />;

  return (
    <>
      {user && (
        <div className="w-[90%] md:w-[80%] m-auto">
          <Info user={user} isYourAccount={true} />
          {user.role === "jobseeker" && (
            <Skills user={user} isYourAccount={true} />
          )}
          {user.role === "recruiter" && <CompanyPage />}
        </div>
      )}
    </>
  );
};

export default Account;
