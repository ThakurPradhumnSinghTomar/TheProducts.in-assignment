import { Router } from "express";
import { prs, issues, deployments, bugs } from "../data/loadData.js";
import { generateInsights } from "../services/insights.js";

const dashboardrouter = Router();

dashboardrouter.get("/", (req, res) => {
  const { developerId, startDate, endDate } = req.query;

  const normalizeQueryValue = (value: unknown) => {
    if (typeof value !== "string") return undefined;
    const normalized = value.trim();
    if (!normalized) return undefined;
    if (normalized === "null" || normalized === "undefined") return undefined;
    return normalized;
  };

  const result =
  generateInsights(
    prs,
    issues,
    deployments,
    bugs,
    {
      developerId: normalizeQueryValue(developerId),
      startDate: normalizeQueryValue(startDate),
      endDate: normalizeQueryValue(endDate),
    }
  );


  res.json(result);


});

export default dashboardrouter;
