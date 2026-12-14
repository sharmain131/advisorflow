
import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  UserPlus,
  Wallet,
  Target,
  CalendarDays,
  Award,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", production: 420000 },
  { month: "Feb", production: 510000 },
  { month: "Mar", production: 465000 },
  { month: "Apr", production: 580000 },
  { month: "May", production: 620000 },
  { month: "Jun", production: 540000 },
  { month: "Jul", production: 690000 },
  { month: "Aug", production: 610000 },
  { month: "Sep", production: 750000 },
  { month: "Oct", production: 680000 },
  { month: "Nov", production: 790000 },
  { month: "Dec", production: 850000 },
];

const advisorData = [
  {
    name: "Malebo Mabela",
    clients: 25,
    leads: 18,
    production: 526280,
    target: 600000,
  },
  {
    name: "Advisor 2",
    clients: 18,
    leads: 14,
    production: 480000,
    target: 600000,
  },
  {
    name: "Advisor 3",
    clients: 12,
    leads: 10,
    production: 390000,
    target: 500000,
  },
  {
    name: "Advisor 4",
    clients: 15,
    leads: 16,
    production: 620000,
    target: 600000,
  },
];

const productData = [
  { name: "Life Cover", percentage: 35, amount: 35 },
  { name: "Education Planning", percentage: 25, amount: 25 },
  { name: "Retirement Planning", percentage: 18, amount: 18 },
  { name: "Investments", percentage: 14, amount: 14 },
  { name: "Other Products", percentage: 8, amount: 8 },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(amount);

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  positive,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>
        <div className="rounded-lg bg-teal-50 p-3 text-teal-600">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold text-slate-900">
        {value}
      </h3>

      <div className="mt-2 flex items-center gap-1 text-xs">
        {positive ? (
          <TrendingUp size={14} className="text-green-600" />
        ) : (
          <TrendingDown size={14} className="text-orange-500" />
        )}
        <span className="text-slate-500">{description}</span>
      </div>
    </div>
  );
}

function Reports() {
  const [period, setPeriod] = useState("12");

  const displayedData =
    period === "3"
      ? monthlyData.slice(-3)
      : period === "6"
      ? monthlyData.slice(-6)
      : monthlyData;

  const totalProduction = advisorData.reduce(
    (total, advisor) => total + advisor.production,
    0
  );

  const totalClients = advisorData.reduce(
    (total, advisor) => total + advisor.clients,
    0
  );

  const totalLeads = advisorData.reduce(
    (total, advisor) => total + advisor.leads,
    0
  );

  const averageConversion =
    totalLeads > 0
      ? Math.round((totalClients / (totalClients + totalLeads)) * 100)
      : 0;

  const chartMaximum = Math.max(
    ...displayedData.map((item) => item.production)
  );

  return (
    <div className="space-y-6 p-5 md:p-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Reports & Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track business performance and team production.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
          <CalendarDays size={17} className="text-slate-500" />
          <span className="text-sm font-medium text-slate-600">
            Reporting Period
          </span>
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="rounded-md border-0 bg-transparent text-sm font-semibold outline-none"
          >
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
            <option value="12">Last 12 months</option>
          </select>
        </div>
      </div>

      {/* Performance cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Production"
          value={formatCurrency(totalProduction)}
          description="Combined advisor production"
          icon={Wallet}
          positive
        />

        <StatCard
          title="Total Clients"
          value={totalClients}
          description="Across the team"
          icon={Users}
          positive
        />

        <StatCard
          title="New Leads"
          value={totalLeads}
          description="Recorded team leads"
          icon={UserPlus}
          positive
        />

        <StatCard
          title="Lead Conversion"
          value={`${averageConversion}%`}
          description="Illustrative portfolio ratio"
          icon={TrendingUp}
          positive
        />
      </div>

      {/* Production chart */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900">
              Monthly Production
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Production performance in South African Rand.
            </p>
          </div>

          <div className="rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-700">
            {period} months
          </div>
        </div>

        <div className="flex h-64 items-end gap-2 border-b border-slate-200 pb-2 sm:gap-4">
          {displayedData.map((item) => (
            <div
              key={item.month}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="hidden text-xs text-slate-500 sm:block">
                {Math.round(item.production / 1000)}k
              </span>

              <div
                className="w-full max-w-14 rounded-t-md bg-teal-500 transition-all hover:bg-teal-700"
                style={{
                  height: `${(item.production / chartMaximum) * 78}%`,
                  minHeight: "8px",
                }}
                title={`${item.month}: ${formatCurrency(item.production)}`}
              />

              <span className="text-xs font-medium text-slate-500">
                {item.month}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-slate-500">
            Highest month:{" "}
            <strong className="text-slate-800">
              {displayedData.reduce(
                (highest, item) =>
                  item.production > highest.production ? item : highest
              ).month}
            </strong>
          </span>

          <span className="font-semibold text-teal-700">
            {formatCurrency(
              displayedData.reduce(
                (total, item) => total + item.production,
                0
              )
            )}
          </span>
        </div>
      </section>

      {/* Advisor performance */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
            <Award size={21} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">
              Advisor Performance
            </h3>
            <p className="text-sm text-slate-500">
              Compare production and client activity.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="px-3 py-3">Advisor</th>
                <th className="px-3 py-3">Clients</th>
                <th className="px-3 py-3">Leads</th>
                <th className="px-3 py-3">Production</th>
                <th className="px-3 py-3">Target</th>
                <th className="px-3 py-3">Progress</th>
              </tr>
            </thead>

            <tbody>
              {advisorData.map((advisor) => {
                const progress = Math.round(
                  (advisor.production / advisor.target) * 100
                );

                return (
                  <tr
                    key={advisor.name}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="px-3 py-4 font-semibold text-slate-800">
                      {advisor.name}
                    </td>

                    <td className="px-3 py-4">
                      {advisor.clients}
                    </td>

                    <td className="px-3 py-4">
                      {advisor.leads}
                    </td>

                    <td className="px-3 py-4 font-medium">
                      {formatCurrency(advisor.production)}
                    </td>

                    <td className="px-3 py-4">
                      {formatCurrency(advisor.target)}
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${
                              progress >= 100
                                ? "bg-green-500"
                                : "bg-teal-500"
                            }`}
                            style={{
                              width: `${Math.min(progress, 100)}%`,
                            }}
                          />
                        </div>

                        <span className="text-xs font-semibold">
                          {progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Product breakdown and target */}
      <div className="grid gap-6 lg:grid-cols-2">

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <BarChart3 size={21} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Product Breakdown
              </h3>
              <p className="text-sm text-slate-500">
                Illustrative distribution by product.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {productData.map((product) => (
              <div key={product.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {product.name}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {product.percentage}%
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-teal-500"
                    style={{ width: `${product.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
              <Target size={21} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Team Monthly Target
              </h3>
              <p className="text-sm text-slate-500">
                Illustrative target tracking.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">
              Team production
            </p>

            <h3 className="mt-2 text-3xl font-bold text-slate-900">
              {formatCurrency(totalProduction)}
            </h3>

            <div className="mt-5 flex justify-between text-sm">
              <span className="text-slate-500">
                Team target
              </span>
              <span className="font-semibold">
                {formatCurrency(
                  advisorData.reduce(
                    (total, advisor) => total + advisor.target,
                    0
                  )
                )}
              </span>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-teal-500"
                style={{
                  width: `${Math.min(
                    (totalProduction /
                      advisorData.reduce(
                        (total, advisor) => total + advisor.target,
                        0
                      )) *
                      100,
                    100
                  )}%`,
                }}
              />
            </div>

            <p className="mt-3 text-sm font-semibold text-teal-700">
              {Math.round(
                (totalProduction /
                  advisorData.reduce(
                    (total, advisor) => total + advisor.target,
                    0
                  )) *
                  100
              )}% of combined target
            </p>
          </div>

          <div className="mt-5 flex items-start gap-3">
            <ArrowUpRight
              size={20}
              className="mt-0.5 text-teal-600"
            />
            <p className="text-sm text-slate-500">
              Use this section to monitor team progress and identify
              opportunities to improve production.
            </p>
          </div>
        </section>
      </div>

      <p className="pb-4 text-center text-xs text-slate-400">
        AdvisorFlow Reports | Demonstration data
      </p>
    </div>
  );
}

export default Reports;
