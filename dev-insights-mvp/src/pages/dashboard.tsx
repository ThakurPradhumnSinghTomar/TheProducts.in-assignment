import React, { useEffect, useState } from "react";
import { getDashboard } from "../hooks/getDashboard";
import { MetricCard } from "../components/metriccard";
import { InsightCard } from "../components/insightcard";
import { getDevelopers } from "../hooks/getDevelopers";

const Dashboard = () => {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [dev, setDev] = useState("");

  const { dashboardData, loading, error, fetchDashboard } = getDashboard();
  const { developers } = getDevelopers();

  // Add this guard early
  if (loading && !dashboardData) {
    return (
      <div className="min-h-screen bg-[#06070b] flex items-center justify-center">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-white/20 border-t-white" />
      </div>
    );
  }

  if (!dashboardData) return null;

  const data = dashboardData;
  //console.log("dashboard data is here :", dashboardData);

  const metricCards = [
    {
      title: "Average Lead Time",
      value: data.metrics.leadTime.avgLeadTime,
      subtitle: `${data.metrics.leadTime.totalPRs} PRs analyzed`,
      details: {
        slowestPR: data.metrics.leadTime.slowestPR.prId,
        slowestLeadTime: data.metrics.leadTime.slowestPR.leadTime,
      },
    },
    {
      title: "Average Cycle Time",
      value: data.metrics.cycleTime.avgCycleTime,
      subtitle: `${data.metrics.cycleTime.totalCompletedIssues} completed issues`,
      details: {
        slowestIssue: data.metrics.cycleTime.slowestIssue.issueId,
        slowestCycleTime: data.metrics.cycleTime.slowestIssue.cycleTime,
      },
    },
    {
      title: "Bug Rate",
      value: data.metrics.bugRate.bugRate,
      subtitle: `${data.metrics.bugRate.totalBugs} bugs / ${data.metrics.bugRate.totalCompletedIssues} issues`,
      details: {
        totalBugs: data.metrics.bugRate.totalBugs,
        totalCompletedIssues: data.metrics.bugRate.totalCompletedIssues,
      },
    },
    {
      title: "PR Throughput",
      value: data.metrics.prThroughput.totalMergedPRs,
      subtitle: "Merged pull requests",
      details: {
        prs: data.metrics.prThroughput.prs,
      },
    },
    {
      title: "Deployment Frequency",
      value: data.metrics.deploymentFrequency.deploymentFrequency,
      subtitle: `${data.metrics.deploymentFrequency.deployments.length} deployments`,
      details: {
        deployments: data.metrics.deploymentFrequency.deployments,
      },
    },
  ];

  const insightCards = data.insights.map((insight: any, index: number) => ({
    id: index,
    severity: insight.severity,
    title: insight.title,
    reason: insight.reason,
    causedBy: insight.causedBy,
    actions: insight.actions,
  }));

  const resetFilters = () => {
    setDev("");
    setStart("");
    setEnd("");
  };

  return (
    <div className="min-h-screen bg-[#06070b] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gray-500">
              Developer Analytics
            </p>

            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Team Productivity Dashboard
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-9 text-gray-400">
              Monitor contribution analytics, developer performance,
              productivity trends, and engineering insights across the team.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-5 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.06]">
                <svg
                  className="h-6 w-6 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 19.5a7.5 7.5 0 0115 0"
                  />
                </svg>
              </div>

            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl backdrop-blur-xl">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">
                Analytics Filters
              </h2>
              <p className="mt-2 text-lg text-gray-500">
                Filter dashboard analytics using developer and date range.
              </p>
            </div>

            <div className="self-start rounded-full border border-white/10 bg-black/30 px-5 py-2 text-sm text-gray-400">
              All filters are optional
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            {/* Developer */}
            <div className="xl:col-span-3">
              <label className="mb-3 block text-lg font-medium text-gray-300">
                Developer
              </label>
              <select
                value={dev}
                onChange={(e) => setDev(e.target.value)}
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#05060a] px-5 text-lg text-white outline-none transition focus:border-white/20"
              >
                <option value="">All Developers</option>
                {developers?.map((developer: any) => (
                  <option key={developer.id} value={developer.id }>
                    {developer.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Start Date */}
            <div className="xl:col-span-3">
              <label className="mb-3 block text-lg font-medium text-gray-300">
                Start Date
              </label>
              <input
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#05060a] px-5 text-lg text-white outline-none transition focus:border-white/20"
              />
            </div>

            {/* End Date */}
            <div className="xl:col-span-3">
              <label className="mb-3 block text-lg font-medium text-gray-300">
                End Date
              </label>
              <input
                type="date"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#05060a] px-5 text-lg text-white outline-none transition focus:border-white/20"
              />
            </div>

            {/* Buttons */}
            <div className="xl:col-span-3">
              <label className="mb-3 block text-lg font-medium opacity-0">
                Actions
              </label>

              <div className="flex h-14 gap-3">
                <button
                  onClick={() => fetchDashboard({developerId:dev,startDate:start,endDate:end})}
                  disabled={loading}
                  className="flex-1 rounded-2xl bg-white px-6 font-semibold text-black transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Loading..." : "Apply Filters"}
                </button>

                <button
                  onClick={resetFilters}
                  className="rounded-2xl border border-white/10 bg-black/30 px-6 font-semibold text-white transition hover:bg-white/5"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {/* Dashboard Content */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl backdrop-blur-xl">
          {loading ? (
            <div className="flex h-[420px] items-center justify-center">
              <div className="h-14 w-14 animate-spin rounded-full border-4 border-white/20 border-t-white" />
            </div>
          ) : (
            <div className="space-y-10">
              {/* Metrics */}
              <section>
                <h2 className="mb-6 text-3xl font-semibold text-white">
                  Key Metrics
                </h2>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5">
                  {metricCards?.map((card) => (
                    <MetricCard
                      key={card.title}
                      title={card.title}
                      value={card.value}
                      subtitle={card.subtitle}
                      details={card.details}
                    />
                  ))}
                </div>
              </section>

              {/* Insights */}
              <section>
                <h2 className="mb-6 text-3xl font-semibold text-white">
                  Engineering Insights
                </h2>

                {insightCards?.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {insightCards.map((insight: any) => (
                      <InsightCard
                        key={insight.id}
                        severity={insight.severity}
                        title={insight.title}
                        reason={insight.reason}
                        causedBy={insight.causedBy}
                        actions={insight.actions}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-white/10 bg-black/20 p-10 text-center text-gray-500">
                    No insights available.
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
