
import { useState } from "react";
import {
  Search,
  Plus,
  UserPlus,
  Clock,
  CheckCircle,
  Pencil,
  Trash2,
  X,
  Users,
  CalendarDays,
} from "lucide-react";

const emptyLead = {
  name: "",
  phone: "",
  email: "",
  source: "",
  advisor: "",
  product: "",
  followUpDate: "",
  notes: "",
  status: "New",
};

const statuses = [
  "New",
  "Contacted",
  "Interested",
  "Appointment Booked",
  "Converted",
  "Not Interested",
];

const initialLeads = [
  {
    id: 1,
    name: "Lerato Molefe",
    phone: "071 111 2233",
    email: "lerato@email.com",
    source: "Referral",
    advisor: "Advisor 1",
    product: "Life Cover",
    followUpDate: "2026-12-10",
    notes: "Interested in family protection.",
    status: "New",
  },
  {
    id: 2,
    name: "David Khumalo",
    phone: "072 222 3344",
    email: "david@email.com",
    source: "Social Media",
    advisor: "Advisor 2",
    product: "Retirement Planning",
    followUpDate: "2026-12-11",
    notes: "Needs retirement planning illustration.",
    status: "Contacted",
  },
  {
    id: 3,
    name: "Zanele Ndlovu",
    phone: "073 333 4455",
    email: "zanele@email.com",
    source: "Wellness Day",
    advisor: "Advisor 1",
    product: "Education Planning",
    followUpDate: "2026-12-12",
    notes: "Interested in saving for child's education.",
    status: "Interested",
  },
];

export default function Leads() {
  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [newLead, setNewLead] = useState({ ...emptyLead });

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = [
      lead.name,
      lead.phone,
      lead.email,
      lead.advisor,
      lead.source,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || lead.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  function addLead(e) {
    e.preventDefault();

    setLeads((previous) => [
      ...previous,
      { ...newLead, id: Date.now() },
    ]);

    setNewLead({ ...emptyLead });
    setShowForm(false);
  }

  function updateLead(e) {
    e.preventDefault();

    setLeads((previous) =>
      previous.map((lead) =>
        lead.id === editingLead.id ? editingLead : lead
      )
    );

    setEditingLead(null);
  }

  function deleteLead(lead) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${lead.name}?`
    );

    if (!confirmed) return;

    setLeads((previous) =>
      previous.filter((item) => item.id !== lead.id)
    );
  }

  function updateStatus(id, status) {
    setLeads((previous) =>
      previous.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  }

  function LeadForm({
    lead,
    setLead,
    onSubmit,
    title,
    onCancel,
  }) {
    return (
      <form
        onSubmit={onSubmit}
        className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            {title}
          </h3>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Full name and surname"
            value={lead.name}
            onChange={(e) =>
              setLead({ ...lead, name: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          />

          <input
            required
            type="tel"
            placeholder="Phone number"
            value={lead.phone}
            onChange={(e) =>
              setLead({ ...lead, phone: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          />

          <input
            type="email"
            placeholder="Email address"
            value={lead.email}
            onChange={(e) =>
              setLead({ ...lead, email: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          />

          <select
            required
            value={lead.source}
            onChange={(e) =>
              setLead({ ...lead, source: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          >
            <option value="">Select lead source</option>
            <option>Referral</option>
            <option>Social Media</option>
            <option>Cold Calling</option>
            <option>Wellness Day</option>
            <option>Company Activation</option>
            <option>Existing Client</option>
            <option>Website</option>
            <option>Other</option>
          </select>

          <input
            required
            placeholder="Assigned financial advisor"
            value={lead.advisor}
            onChange={(e) =>
              setLead({ ...lead, advisor: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          />

          <select
            value={lead.product}
            onChange={(e) =>
              setLead({ ...lead, product: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          >
            <option value="">Financial planning interest</option>
            <option>Life Cover</option>
            <option>Critical Illness</option>
            <option>Disability Cover</option>
            <option>Retrenchment Cover</option>
            <option>Education Planning</option>
            <option>Tax-Free Savings</option>
            <option>Investments</option>
            <option>Retirement Planning</option>
            <option>Estate Planning / Wills</option>
            <option>Business Assurance</option>
          </select>

          <div>
            <input
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              value={lead.followUpDate}
              onChange={(e) =>
                setLead({ ...lead, followUpDate: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 p-3"
            />
            <p className="mt-1 text-xs text-slate-500">
              Next follow-up date
            </p>
          </div>

          <select
            value={lead.status}
            onChange={(e) =>
              setLead({ ...lead, status: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <textarea
          rows={3}
          placeholder="Notes about this lead..."
          value={lead.notes}
          onChange={(e) =>
            setLead({ ...lead, notes: e.target.value })
          }
          className="mt-4 w-full rounded-lg border border-slate-200 p-3"
        />

        <div className="mt-5 flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Save Lead
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border px-5 py-3 text-sm"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="p-5 md:p-8">

      {/* Page heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Lead Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Capture, assign and track potential clients.
          </p>
        </div>

        <button
          onClick={() => {
            setNewLead({ ...emptyLead });
            setEditingLead(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          <Plus size={18} />
          Add New Lead
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <Users className="mb-3 text-blue-600" size={23} />
          <p className="text-sm text-slate-500">Total Leads</p>
          <h3 className="mt-1 text-3xl font-bold">{leads.length}</h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <UserPlus className="mb-3 text-purple-600" size={23} />
          <p className="text-sm text-slate-500">New Leads</p>
          <h3 className="mt-1 text-3xl font-bold">
            {leads.filter((lead) => lead.status === "New").length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <Clock className="mb-3 text-orange-500" size={23} />
          <p className="text-sm text-slate-500">Follow-ups Scheduled</p>
          <h3 className="mt-1 text-3xl font-bold">
            {leads.filter((lead) => lead.followUpDate).length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <CheckCircle className="mb-3 text-green-600" size={23} />
          <p className="text-sm text-slate-500">Converted Leads</p>
          <h3 className="mt-1 text-3xl font-bold">
            {leads.filter((lead) => lead.status === "Converted").length}
          </h3>
        </div>

      </div>

      {/* Add form */}
      {showForm && (
        <LeadForm
          lead={newLead}
          setLead={setNewLead}
          onSubmit={addLead}
          title="Register New Lead"
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Edit form */}
      {editingLead && (
        <LeadForm
          lead={editingLead}
          setLead={setEditingLead}
          onSubmit={updateLead}
          title="Edit Lead"
          onCancel={() => setEditingLead(null)}
        />
      )}

      {/* Lead table */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="mb-5 flex flex-col gap-3 md:flex-row">

          <div className="flex flex-1 items-center gap-3 rounded-lg border border-slate-200 px-3">
            <Search size={19} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads by name, phone or advisor..."
              className="w-full py-3 text-sm outline-none"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-lg border border-slate-200 p-3 text-sm"
          >
            <option value="All">All Lead Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-3">Lead Name</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Source</th>
                <th className="p-3">Advisor</th>
                <th className="p-3">Follow-up</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-slate-100 hover:bg-slate-50"
                >
                  <td className="p-3">
                    <p className="font-semibold">{lead.name}</p>
                    <p className="text-xs text-slate-500">
                      {lead.product || "No product selected"}
                    </p>
                  </td>

                  <td className="p-3">
                    <p>{lead.phone}</p>
                    <p className="text-xs text-slate-500">{lead.email}</p>
                  </td>

                  <td className="p-3">{lead.source}</td>
                  <td className="p-3">{lead.advisor}</td>

                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={15} className="text-slate-400" />
                      {lead.followUpDate || "Not set"}
                    </div>
                  </td>

                  <td className="p-3">
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateStatus(lead.id, e.target.value)
                      }
                      className="max-w-40 rounded-lg border border-slate-200 p-2 text-xs"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-3">

                      <button
                        title="Edit lead"
                        onClick={() => {
                          setEditingLead({ ...lead });
                          setShowForm(false);
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        title="Delete lead"
                        onClick={() => deleteLead(lead)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="p-8 text-center text-slate-500"
                  >
                    No leads found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}
