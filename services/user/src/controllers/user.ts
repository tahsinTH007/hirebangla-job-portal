import axios from "axios";

import type { AuthenticatedRequest } from "../middlewares/auth.js";
import getBuffer from "../utils/buffer.js";
import { sql } from "../utils/db.js";
import ErrorHandler from "../utils/errorHandler.js";
import { TryCatch } from "../utils/TryCatch.js";
import { application } from "express";

export const myProfile = TryCatch(async (req: AuthenticatedRequest, res) => {
  const user = req.user;

  res.json(user);
});

export const getUserProfile = TryCatch(async (req, res) => {
  const { userId } = req.params;

  const users =
    await sql`SELECT u.user_id, u.name, u.email, u.phone_number, u.bio, u.role, u.resume,u.resume_public_id, u.profile_pic,u.profile_pic_public_id, u.subscription, ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL) AS skills  FROM users u LEFT JOIN user_skills us ON u.user_id = us.user_id LEFT JOIN skills s ON us.skill_id = s.skill_id WHERE u.user_id = ${userId} GROUP BY u.user_id;`;

  if (users.length === 0) {
    throw new ErrorHandler(404, "User not found");
  }

  const user = users[0]!;

  user.skills = user.skills || [];

  res.json(user);
});

export const updateUserProfile = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    const user = req.user;

    if (!user) {
      throw new ErrorHandler(401, "Authentication Required");
    }

    const { name, phoneNumber, bio } = req.body;

    const newName = name || user.name;
    const newPhoneNumber = phoneNumber || user.phone_number;
    const newbio = bio || user.bio;

    const [updateUser] = await sql`
     UPDATE users SET name = ${newName}, phone_number = ${newPhoneNumber}, bio = ${newbio} where user_id = ${user.user_id} RETURNING user_id, name, email, phone_number, bio;
    `;

    res.json({
      message: "Profile updated successfully",
      updateUser,
    });
  }
);

export const updateProfilePic = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    const user = req.user;

    if (!user) {
      throw new ErrorHandler(401, "Authentication Required");
    }

    const file = req.file;

    if (!file) {
      throw new ErrorHandler(400, "No Image file provided.");
    }

    const oldPublicId = req.user?.profile_pic_public_id;

    const fileBuffer = getBuffer(file);

    if (!fileBuffer || !fileBuffer.content) {
      throw new ErrorHandler(500, "Failed to generate buffer.");
    }

    const { data: uploadResult } = await axios.post(
      `${process.env.UPLOAD_SERVICE}/api/utils/upload`,
      {
        buffer: fileBuffer.content,
        public_id: oldPublicId,
      }
    );

    const [updateUser] = await sql`
     UPDATE users SET profile_pic = ${uploadResult.url}, profile_pic_public_id = ${uploadResult.public_id} where user_id = ${user.user_id} RETURNING user_id, name, profile_pic;
    `;

    res.json({
      message: "Profile pic updated successfully",
      updateUser,
    });
  }
);

export const updateResume = TryCatch(async (req: AuthenticatedRequest, res) => {
  const user = req.user;

  if (!user) {
    throw new ErrorHandler(401, "Authentication Required");
  }

  const file = req.file;

  if (!file) {
    throw new ErrorHandler(400, "No Image file provided.");
  }

  const oldPublicId = req.user?.resume_public_id;

  const fileBuffer = getBuffer(file);

  if (!fileBuffer || !fileBuffer.content) {
    throw new ErrorHandler(500, "Failed to generate buffer.");
  }

  const { data: uploadResult } = await axios.post(
    `${process.env.UPLOAD_SERVICE}/api/utils/upload`,
    {
      buffer: fileBuffer.content,
      public_id: oldPublicId,
    }
  );

  const [updateUser] = await sql`
     UPDATE users SET resume = ${uploadResult.url}, resume_public_id = ${uploadResult.public_id} where user_id = ${user.user_id} RETURNING user_id, name, resume;
    `;

  res.json({
    message: "Resume updated successfully",
    updateUser,
  });
});

export const addSkillToUser = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    const userId = req.user?.user_id;
    const { skillName } = req.body;

    if (!skillName || skillName.trim() === "") {
      throw new ErrorHandler(400, "Please provide a skill name");
    }

    let wasSkillAdded = false;

    try {
      await sql`BEGIN`;

      const users =
        await sql`SELECT user_id FROM users WHERE user_id = ${userId}`;

      if (users.length === 0) {
        throw new ErrorHandler(400, "Please provide a skill name");
      }

      const [skill] =
        await sql`INSERT INTO skills (name) VALUES (${skillName.trim()}) ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name RETURNING skill_id`;

      const skillId = skill?.skill_id;

      const insertionResult =
        await sql`INSERT INTO user_skills (user_id, skill_id) VALUES (${userId}, ${skillId}) ON CONFLICT (user_id, skill_id) DO NOTHING RETURNING user_id`;

      if (insertionResult.length > 0) {
        wasSkillAdded = true;
      }

      await sql`COMMIT`;
    } catch (error) {
      await sql`ROLLBACK`;
      throw error;
    }

    if (!wasSkillAdded) {
      res.status(200).json({
        message: "User already possess this skill",
      });
    }

    res.status(200).json({
      message: `Skill ${skillName.trim()} was added successfully`,
    });
  }
);

export const deleteSkillFromUser = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    const user = req.user;

    if (!user) {
      throw new ErrorHandler(401, "Authentication Required");
    }

    const { skillName } = req.body;

    if (!skillName || skillName.trim() === "") {
      throw new ErrorHandler(400, "Please provide a skill name");
    }

    const result = await sql`DELETE FROM user_skills WHERE user_id = ${
      user.user_id
    } AND skill_id = (SELECT skill_id FROM skills WHERE name = ${skillName.trim()}) RETURNING user_id;`;

    if (result.length === 0) {
      throw new ErrorHandler(404, `Skill ${skillName.trim()} not found`);
    }

    res.json({
      message: `Skill ${skillName.trim()} was deleted successfully`,
    });
  }
);

export const applyForJob = TryCatch(async (req: AuthenticatedRequest, res) => {
  const user = req.user;

  if (!user) {
    throw new ErrorHandler(401, "Authentication Required");
  }

  if (user.role !== "jobseeker") {
    throw new ErrorHandler(403, "Forbidden: You're not allowed for this api");
  }

  const applicant_id = user.user_id;
  const resume = user.resume;

  if (!resume) {
    throw new ErrorHandler(
      400,
      "You need to add your resume in your profile to apply this jobs."
    );
  }

  const { job_id } = req.body;

  if (!job_id) {
    throw new ErrorHandler(400, "Job id Required");
  }

  const [job] = await sql`SELECT is_active FROM jobs WHERE job_id = ${job_id}`;

  if (!job) {
    throw new ErrorHandler(404, "Job not found with this ID");
  }

  if (!job.is_active) {
    throw new ErrorHandler(404, "Job is not active");
  }

  const now = Date.now();

  const subtime = req.user?.subscription
    ? new Date(req.user.subscription).getTime()
    : 0;

  const isSubscribed = subtime > now;

  let newApplication;

  try {
    [newApplication] =
      await sql` INSERT INTO applications (job_id, applicant_id,
               applicant_email, resume, subscribed) VALUES (${job_id}, ${applicant_id}, ${user?.email}, ${resume}, ${isSubscribed})`;
  } catch (error: any) {
    if (error.code === "23505") {
      throw new ErrorHandler(409, "You have already applied this job.");
    }
    throw error;
  }

  res.json({
    message: "Applied for job successfully",
    application: newApplication,
  });
});

export const getAllApplication = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    const user = req.user;

    if (!user) {
      throw new ErrorHandler(401, "Authentication Required");
    }

    const applications = await sql`
                    SELECT a.*, j.title AS job_title, j.salary AS job_salary, j.location AS
                    job_location FROM applications a JOIN jobs j ON a.job_id = j.job_id WHERE a.
                    applicant_id = ${user.user_id}
                    `;
    res.json(applications);
  }
);
