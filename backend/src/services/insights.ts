import {
  calculateLeadTime,
} from "./metrices.js";

import {
  calculateCycleTime,
} from "./metrices.js";

import {
  calculateBugRate,
} from "./metrices.js";

import {
  calculatePRThroughput,
} from "./metrices.js";

import {
  calculateDeploymentFrequency,
} from "./metrices.js";

type InsightFilters = {
  developerId?: string;
  startDate?: string;
  endDate?: string;
};

export function generateInsights(
  prs: any[],
  issues: any[],
  deployments: any[],
  bugs: any[],
  filters: InsightFilters = {}
) {

  // 1. calculate metrics

  const leadTime =
    calculateLeadTime(
      prs,
      deployments,
      filters
    );

  const cycleTime =
    calculateCycleTime(
      issues,
      filters
    );

  const bugRate =
    calculateBugRate(
      bugs,
      issues,
      filters
    );

  const prThroughput =
    calculatePRThroughput(
      prs,
      filters
    );

  const deploymentFrequency =
    calculateDeploymentFrequency(
      deployments,
      filters
    );

  // 2. combine metrics

  const metrics = {
    leadTime,
    cycleTime,
    bugRate,
    prThroughput,
    deploymentFrequency
  };

  // 3. insights array

  const insights = [];

  // -----------------------------------
  // RULE 1
  // High lead time
  // -----------------------------------

  if (
    leadTime.avgLeadTime > 7
  ) {

    insights.push({
      severity: "high",

      title:
        "Slow delivery speed",

      causedBy: [
        {
          metric: "leadTime",
          value:
            leadTime.avgLeadTime
        }
      ],

      reason:
        "PRs are taking too long to reach production",

      actions: [
        "Reduce PR size",
        "Improve review turnaround time"
      ]
    });
  }

  // -----------------------------------
  // RULE 2
  // High cycle time
  // -----------------------------------

  if (
    cycleTime.avgCycleTime > 5
  ) {

    insights.push({
      severity: "medium",

      title:
        "Tasks may be too large",

      causedBy: [
        {
          metric: "cycleTime",
          value:
            cycleTime.avgCycleTime
        }
      ],

      reason:
        "Issues are spending too much time in progress",

      actions: [
        "Break tasks into smaller chunks",
        "Ship incremental updates"
      ]
    });
  }

  // -----------------------------------
  // RULE 3
  // High bug rate
  // -----------------------------------

  if (
    bugRate.bugRate > 0.3
  ) {

    insights.push({
      severity: "high",

      title:
        "Quality concerns detected",

      causedBy: [
        {
          metric: "bugRate",
          value:
            bugRate.bugRate
        }
      ],

      reason:
        "Production bug rate is above healthy threshold",

      actions: [
        "Increase testing coverage",
        "Strengthen QA review process"
      ]
    });
  }

  // -----------------------------------
  // RULE 4
  // Low deployment frequency
  // -----------------------------------

  if (
    deploymentFrequency.deploymentFrequency < 5
  ) {

    insights.push({
      severity: "medium",

      title:
        "Low deployment frequency",

      causedBy: [
        {
          metric:
            "deploymentFrequency",

          value:
            deploymentFrequency.deploymentFrequency
        }
      ],

      reason:
        "Changes are not reaching production frequently",

      actions: [
        "Automate deployment pipeline",
        "Release smaller changes more often"
      ]
    });
  }

  // -----------------------------------
  // RULE 5
  // Low PR throughput
  // -----------------------------------

  if (
    prThroughput.totalMergedPRs < 5
  ) {

    insights.push({
      severity: "medium",

      title:
        "Low PR throughput",

      causedBy: [
        {
          metric:
            "prThroughput",

          value:
            prThroughput.totalMergedPRs
        }
      ],

      reason:
        "Fewer pull requests are being merged than expected",

      actions: [
        "Reduce task complexity",
        "Encourage smaller PR submissions"
      ]
    });
  }

  // -----------------------------------
  // RULE 6
  // Combined bottleneck rule
  // -----------------------------------

  if (
    leadTime.avgLeadTime > 7 &&
    prThroughput.totalMergedPRs < 5
  ) {

    insights.push({
      severity: "high",

      title:
        "Possible review bottleneck",

      causedBy: [
        {
          metric: "leadTime",
          value:
            leadTime.avgLeadTime
        },
        {
          metric:
            "prThroughput",

          value:
            prThroughput.totalMergedPRs
        }
      ],

      reason:
        "High lead time combined with low throughput suggests PR review delays",

      actions: [
        "Review PRs within 24 hours",
        "Limit oversized pull requests"
      ]
    });
  }

  if (insights.length === 0) {
    insights.push({
      severity: "low",
      title: "Delivery metrics are healthy",
      causedBy: [
        {
          metric: "leadTime",
          value: leadTime.avgLeadTime,
        },
        {
          metric: "cycleTime",
          value: cycleTime.avgCycleTime,
        },
        {
          metric: "bugRate",
          value: bugRate.bugRate,
        },
      ],
      reason:
        "Current data does not trigger any risk rules, so no bottlenecks were detected.",
      actions: [
        "Maintain current development and review practices",
        "Continue monitoring trends for regressions",
      ],
    });
  }

  // 4. return final result

  return {
    metrics,
    insights
  };
}
