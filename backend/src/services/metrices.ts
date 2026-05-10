type MetricFilters = {
  developerId?: string;
  startDate?: string;
  endDate?: string;
};

const inDateRange = (
  value: string | undefined,
  startDate?: string,
  endDate?: string,
) => {
  if (!value) return true;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;

  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  if (start && Number.isNaN(start.getTime())) return false;
  if (end && Number.isNaN(end.getTime())) return false;

  if (start && end) return date >= start && date <= end;
  if (start) return date >= start;
  if (end) return date <= end;
  return true;
};



const toDate = (value: string | undefined) => {
  if (!value) return null;
  const parsed = new Date(String(value));
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export function calculateLeadTime(
  prs: any[],
  deployments: any[],
  filters: MetricFilters = {},
) {
  const { developerId, startDate, endDate } = filters;

  let filteredPRs = [...prs];

  if (developerId) {
    filteredPRs = filteredPRs.filter((pr) => pr.developer_id === developerId);
  }

  filteredPRs = filteredPRs.filter((pr) =>
    inDateRange(pr.opened_at, startDate, endDate),
  );

  let totalLeadTime = 0;
  let validPRCount = 0;
  let slowestPR = { prId: null as string | null, leadTime: 0 };

  for (const pr of filteredPRs) {
    const deployment = deployments.find(
      (d) =>
        d.pr_id === pr.pr_id &&
        d.environment === "prod" &&
        d.status === "success",
    );

    if (!deployment) continue;

    const openedAt = new Date(pr.opened_at);
    const deployedAt = new Date(deployment.completed_at);
    const diffInDays =
      (deployedAt.getTime() - openedAt.getTime()) / (1000 * 60 * 60 * 24);

    totalLeadTime += diffInDays;
    validPRCount++;

    if (diffInDays > slowestPR.leadTime) {
      slowestPR = {
        prId: pr.pr_id,
        leadTime: diffInDays,
      };
    }
  }

  return {
    avgLeadTime: validPRCount === 0 ? 0 : totalLeadTime / validPRCount,
    totalPRs: validPRCount,
    slowestPR,
  };
}

export function calculateCycleTime(issues: any[], filters: MetricFilters = {}) {
  const { developerId, startDate, endDate } = filters;
  let filteredIssues = [...issues];

  if (developerId) {
    filteredIssues = filteredIssues.filter(
      (issue) => issue.developer_id === developerId,
    );
  }

  filteredIssues = filteredIssues.filter((issue) =>
    inDateRange(issue.in_progress_at, startDate, endDate),
  );

  let totalCycleTime = 0;
  let completedIssues = 0;
  let slowestIssue = {
    issueId: null as string | null,
    cycleTime: 0,
  };

  for (const issue of filteredIssues) {
    const inProgressAt = toDate(issue.in_progress_at);
    const doneAt = toDate(issue.done_at);
    if (!inProgressAt || !doneAt) continue;

    const diffInDays = (doneAt.getTime() - inProgressAt.getTime()) / 86400000;
    totalCycleTime += diffInDays;
    completedIssues++;

    if (diffInDays > slowestIssue.cycleTime) {
      slowestIssue = { issueId: issue.issue_id, cycleTime: diffInDays };
    }
  }

  return {
    avgCycleTime: completedIssues === 0 ? 0 : totalCycleTime / completedIssues,
    totalCompletedIssues: completedIssues,
    slowestIssue,
  };
}

export function calculatePRThroughput(prs: any[], filters: MetricFilters = {}) {
  const { developerId, startDate, endDate } = filters;

  let filteredPRs = [...prs];

  if (developerId) {
    filteredPRs = filteredPRs.filter((pr) => pr.developer_id === developerId);
  }

  filteredPRs = filteredPRs
    .filter((pr) => pr.status === "merged")
    .filter((pr) => inDateRange(pr.merged_at, startDate, endDate));

  return {
    totalMergedPRs: filteredPRs.length,
    prs: filteredPRs,
  };
}

export function calculateDeploymentFrequency(
  deployments: any[],
  filters: MetricFilters = {},
) {
  const { developerId, startDate, endDate } = filters;

  let filteredDeployments = [...deployments];

  if (developerId) {
    filteredDeployments = filteredDeployments.filter(
      (deployment) => deployment.developer_id === developerId,
    );
  }

  filteredDeployments = filteredDeployments
    .filter((deployment) => deployment.status === "success")
    .filter((deployment) => deployment.environment === "prod")
    .filter((deployment) =>
      inDateRange(deployment.completed_at, startDate, endDate),
    );

  return {
    deploymentFrequency: filteredDeployments.length,
    deployments: filteredDeployments,
  };
}

export function calculateBugRate(
  bugs: any[],
  issues: any[],
  filters: MetricFilters = {},
) {
  const { developerId, startDate, endDate } = filters;

  let filteredBugs = [...bugs];
  let filteredIssues = [...issues];

  if (developerId) {
    filteredBugs = filteredBugs.filter(
      (bug) => bug.developer_id === developerId,
    );
    filteredIssues = filteredIssues.filter(
      (issue) => issue.developer_id === developerId,
    );
  }

  filteredBugs = filteredBugs.filter((bug) => bug.escaped_to_prod === "Yes");
  filteredBugs = filteredBugs.filter((bug) =>
    inDateRange(`${bug.month_found}-01`, startDate, endDate),
  );
  filteredIssues = filteredIssues.filter((issue) =>
    inDateRange(issue.done_at, startDate, endDate),
  );

  const escapedBugsCount = filteredBugs.length;
  const completedIssuesCount = filteredIssues.filter(
    (issue) => issue.status === "Done",
  ).length;

  return {
    escapedBugs: escapedBugsCount,
    completedIssues: completedIssuesCount,
    totalBugs: escapedBugsCount,
    totalIssues: completedIssuesCount,
    bugRate: completedIssuesCount === 0 ? 0 : escapedBugsCount / completedIssuesCount,
  };
}
