
import { useState } from "react";

import Clients from "./pages/Clients";
import Leads from "./pages/Leads";
import Appointments from "./pages/Appointments";
import FollowUps from "./pages/FollowUps";
import Quotes from "./pages/Quotes";
import FNA from "./pages/FNA";
import Settings from "./pages/Settings";
import Reports from "./pages/Reports";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarDays,
  ClipboardList,
  FileText,
  BarChart3,
  Settings as SettingsIcon,
  Bell,
  Plus,
  TrendingUp,
  Clock,
  CheckCircle,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Leads", icon: UserPlus },
  { name: "Clients", icon: Users },
  { name: "Appointments", icon: CalendarDays },
  { name: "Follow-ups", icon: ClipboardList },
  { name: "Quotes", icon: FileText },
  { name: "FNA", icon: ClipboardList },
  { name: "Reports", icon: BarChart3 },
];

const stats = [
  {
    title: "Total Clients",
    value: "60",
    note: "Your client portfolio",
    icon: Users,
    color: "blue",
  },
  {
    title: "New Leads",
    value: "10",
    note: "Potential clients",
    icon: UserPlus,
    color: "purple",
  },
  {
    title: "Follow-ups Due",
    value: "12",
    note: "Require attention",
    icon: Clock,
    color: "orange",
  },
  {
    title: "Pending Appointments",
    value: "23",
    note: "Scheduled meetings",
    icon: CalendarDays,
    color: "teal",
  },
  {
    title: "Completed Appointments",
    value: "25",
    note: "Successfully completed",
    icon: CheckCircle,
    color: "green",
  },
];

const pageDescriptions = {
  Dashboard: "Welcome back! Here's your team's overview.",
  Leads: "Manage prospects and potential clients.",
  Clients: "Manage your client portfolio.",
  Appointments: "Manage your advisory meetings.",
  "Follow-ups": "Keep track of client follow-ups.",
  Quotes: "Prepare and manage client quotations.",
  FNA: "Review financial needs analysis assessments.",
  Reports: "Monitor your team's performance.",
  Settings: "Manage your profile and preferences.",
};

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileOpen(false);
  };

  const colors = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
    teal: "bg-teal-100 text-teal-600",
    green: "bg-green-100 text-green-600",
  };

  const renderPage = () => {
    switch (activePage) {
      case "Leads":
        return <Leads />;

      case "Clients":
        return <Clients />;

      case "Appointments":
        return <Appointments />;

      case "Follow-ups":
        return <FollowUps />;

      case "Quotes":
        return <Quotes />;

      case "FNA":
        return <FNA />;

      case "Settings":
        return <Settings />;

      case "Reports":
        return <Reports />;

      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => (
    <div className="p-5 md:p-8">
      {/* Welcome section */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Practice Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor clients, leads and team activities.
          </p>
        </div>

        <button
          onClick={() => navigateTo("Clients")}
          className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
        >
          <Plus size={18} />
          Add New Client
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className={`rounded-lg p-3 ${colors[stat.color]}`}>
                  <Icon size={21} />
                </div>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                {stat.note}
              </p>
            </div>
          );
        })}
      </div>

      {/* Lower dashboard */}
      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900">
              Recent Activity
            </h3>
            <TrendingUp className="text-teal-600" size={20} />
          </div>

          <div className="mt-6 space-y-5">
            {[
              ["New client registered", "Client management", "Today"],
              ["Follow-up required", "Client relationship", "Today"],
              ["Appointment completed", "Advisory meeting", "Yesterday"],
            ].map((activity) => (
              <div key={activity[0]} className="flex gap-3">
                <div className="mt-1 h-2.5 w-2.5 rounded-full bg-teal-500" />

                <div className="flex-1">
                  <p className="text-sm font-semibold">
                    {activity[0]}
                  </p>
                  <p className="text-xs text-slate-500">
                    {activity[1]}
                  </p>
                </div>

                <span className="text-xs text-slate-400">
                  {activity[2]}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900">
              Quick Actions
            </h3>
            <Plus className="text-teal-600" size={20} />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              { label: "Add a Lead", page: "Leads" },
              { label: "Register Client", page: "Clients" },
              { label: "Schedule Meeting", page: "Appointments" },
              { label: "Create Quote", page: "Quotes" },
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => navigateTo(action.page)}
                className="rounded-lg border border-slate-200 p-4 text-left text-sm font-medium transition hover:border-teal-500 hover:bg-teal-50"
              >
                <Plus size={18} className="mb-3 text-teal-600" />
                {action.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <p className="mt-8 text-center text-xs text-slate-400">
        AdvisorFlow © 2026 | Financial Advisor Management Platform
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen">

        {/* Desktop Sidebar */}
        <aside className="hidden w-64 flex-col bg-slate-950 text-white md:flex">
          <div className="border-b border-slate-800 px-6 py-7">
            <h1 className="text-2xl font-bold">
              Advisor<span className="text-teal-400">Flow</span>
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Financial Advisor Platform
            </p>
          </div>

          <nav className="flex-1 space-y-2 px-4 py-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Workspace
            </p>

            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => navigateTo(item.name)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                    item.name === activePage
                      ? "bg-teal-500 text-white"
                      : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-slate-800 p-4">
            <button
              onClick={() => navigateTo("Settings")}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                activePage === "Settings"
                  ? "bg-teal-500 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <SettingsIcon size={19} />
              Settings
            </button>

            <div className="mt-4 rounded-lg bg-slate-900 p-3">
              <p className="text-sm font-semibold">
                Team Workspace
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Manage your advisory team
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">

          {/* Header */}
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

              <div>
                <h2 className="text-xl font-bold">
                  {activePage}
                </h2>
                <p className="text-sm text-slate-500">
                  {pageDescriptions[activePage]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                className="relative rounded-full p-2 hover:bg-slate-100"
                aria-label="Notifications"
              >
                <Bell size={21} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              </button>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-700">
                  MM
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-semibold">
                    Team Manager
                  </p>
                  <p className="text-xs text-slate-500">
                    Administrator
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Mobile Navigation */}
          {mobileOpen && (
            <nav className="space-y-1 border-b border-slate-200 bg-slate-950 p-4 md:hidden">
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    onClick={() => navigateTo(item.name)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${
                      activePage === item.name
                        ? "bg-teal-500 text-white"
                        : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <Icon size={19} />
                    {item.name}
                  </button>
                );
              })}

              <button
                onClick={() => navigateTo("Settings")}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-slate-800"
              >
                <SettingsIcon size={19} />
                Settings
              </button>
            </nav>
          )}

          {/* Page Display */}
          {renderPage()}

        </main>
      </div>
    </div>
  );
}

export default App;
