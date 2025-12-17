import express from "express";
import { isAuth } from "../middlewares/auth.js";
import uploadFile from "../middlewares/multer.js";
import { createCompany, createJob, deleteCompany, getAllActiveJobs, getAllApplicationForJob, getAllCompany, getCompanyDetails, getSingleJobs, updateApplication, updateJob, } from "../controllers/job.js";
const router = express.Router();
router.post("/company/new", isAuth, uploadFile, createCompany);
router.delete("/company/:companyId", isAuth, deleteCompany);
router.post("/new", isAuth, createJob);
router.get("/company/all", isAuth, getAllCompany);
router.put("/:jobId", isAuth, updateJob);
router.get("/company/:companyId", getCompanyDetails);
router.get("/all", getAllActiveJobs);
router.get("/:jobId", getSingleJobs);
router.get("/application/:jobId", isAuth, getAllApplicationForJob);
router.put("/application/update/:applicationId", isAuth, updateApplication);
export default router;
//# sourceMappingURL=job.js.map