
import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Users,
  X,
  UserRound,
} from "lucide-react";

const emptyClient = {
  name: "",
  phone: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  smoker: "",
  occupation: "",
  employer: "",
  education: "",
  monthlyIncome: "",
  monthlyBudget: "",
  advisor: "",
  financialNeeds: [],
};

const planningOptions = [
  "Life Cover",
  "Critical Illness",
  "Disability Cover",
  "Retrenchment Cover",
  "Education Planning",
  "Tax-Free Savings",
  "Investments",
  "Retirement Planning",
  "Estate Planning / Wills",
  "Business Assurance",
];

const initialClients = [
  {
    id: 1,
    name: "Thabo Mokoena",
    phone: "071 234 5678",
    email: "thabo@email.com",
    dateOfBirth: "1985-05-12",
    gender: "Male",
    smoker: "Non-smoker",
    occupation: "Accountant",
    employer: "ABC Company",
    education: "Bachelor's degree",
    monthlyIncome: "35000",
    monthlyBudget: "2000",
    advisor: "Advisor 1",
    financialNeeds: ["Life Cover", "Retirement Planning"],
    status: "Active",
  },
  {
    id: 2,
    name: "Nomsa Dlamini",
    phone: "072 345 6789",
    email: "nomsa@email.com",
    dateOfBirth: "1990-08-20",
    gender: "Female",
    smoker: "Non-smoker",
    occupation: "Teacher",
    employer: "Public School",
    education: "Diploma",
    monthlyIncome: "28000",
    monthlyBudget: "1500",
    advisor: "Advisor 2",
    financialNeeds: ["Education Planning", "Investments"],
    status: "Active",
  },
  {
    id: 3,
    name: "Sipho Nkosi",
    phone: "073 456 7890",
    email: "sipho@email.com",
    dateOfBirth: "1988-03-15",
    gender: "Male",
    smoker: "Smoker",
    occupation: "Manager",
    employer: "XYZ Company",
    education: "Honours degree",
    monthlyIncome: "42000",
    monthlyBudget: "2500",
    advisor: "Advisor 1",
    financialNeeds: ["Life Cover", "Disability Cover"],
    status: "Pending",
  },
];

function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return "";

  const dob = new Date(dateOfBirth + "T00:00:00");
  const today = new Date();

  if (Number.isNaN(dob.getTime()) || dob > today) return "";

  let age = today.getFullYear() - dob.getFullYear();

  if (
    today.getMonth() < dob.getMonth() ||
    (today.getMonth() === dob.getMonth() &&
      today.getDate() < dob.getDate())
  ) {
    age--;
  }

  return age;
}

function formatCurrency(value) {
  if (value === "" || value === null || value === undefined) {
    return "Not provided";
  }

  return Number(value).toLocaleString("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  });
}

export default function Clients() {
const [clients, setClients] = useLocalStorage(
  "advisorflow_clients",
  initialClients
);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [editingClient, setEditingClient] = useState(null);
  const [newClient, setNewClient] = useState(emptyClient);

  const filteredClients = clients.filter((client) =>
    `${client.name} ${client.email} ${client.phone} ${client.advisor}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleAddClient(e) {
    e.preventDefault();

    const client = {
      ...newClient,
      id: Date.now(),
      status: "Active",
    };

    setClients((previous) => [...previous, client]);
    setNewClient({ ...emptyClient });
    setShowForm(false);
  }

  function handleUpdateClient(e) {
    e.preventDefault();

    setClients((previous) =>
      previous.map((client) =>
        client.id === editingClient.id ? editingClient : client
      )
    );

    setEditingClient(null);
  }

  function handleDeleteClient(client) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${client.name}?`
    );

    if (!confirmed) return;

    setClients((previous) =>
      previous.filter((item) => item.id !== client.id)
    );

    if (selectedClient?.id === client.id) {
      setSelectedClient(null);
    }
  }

  function toggleNeed(need, isChecked, formType) {
    if (formType === "edit") {
      const currentNeeds = editingClient.financialNeeds || [];

      setEditingClient({
        ...editingClient,
        financialNeeds: isChecked
          ? [...currentNeeds, need]
          : currentNeeds.filter((item) => item !== need),
      });
    } else {
      const currentNeeds = newClient.financialNeeds || [];

      setNewClient({
        ...newClient,
        financialNeeds: isChecked
          ? [...currentNeeds, need]
          : currentNeeds.filter((item) => item !== need),
      });
    }
  }

  function renderPlanningNeeds(client, formType) {
    return (
      <div className="mt-6">
        <h4 className="mb-3 font-semibold text-slate-800">
          Financial Planning Needs
        </h4>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {planningOptions.map((need) => (
            <label
              key={need}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                checked={(client.financialNeeds || []).includes(need)}
                onChange={(e) =>
                  toggleNeed(need, e.target.checked, formType)
                }
                className="accent-teal-600"
              />
              {need}
            </label>
          ))}
        </div>
      </div>
    );
  }

  function renderClientFields(client, setClient, formType) {
    const fields = [
      { key: "name", label: "Full name and surname", required: true },
      { key: "phone", label: "Phone number", required: true },
      { key: "email", label: "Email address", type: "email", required: true },
      { key: "occupation", label: "Occupation" },
      { key: "employer", label: "Employer / Company" },
      { key: "education", label: "Highest education level" },
      { key: "monthlyIncome", label: "Monthly income (R)", type: "number" },
      { key: "monthlyBudget", label: "Monthly planning budget (R)", type: "number" },
      { key: "advisor", label: "Assigned financial advisor", required: true },
    ];

    return (
      <>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.slice(0, 3).map((field) => (
            <input
              key={field.key}
              required={field.required}
              type={field.type || "text"}
              placeholder={field.label}
              value={client[field.key] || ""}
              onChange={(e) =>
                setClient({ ...client, [field.key]: e.target.value })
              }
              className="min-w-0 rounded-lg border border-slate-200 p-3 outline-none focus:border-teal-500"
            />
          ))}

          <div>
            <input
              required
              type="date"
              value={client.dateOfBirth || ""}
              max={new Date().toLocaleDateString("en-CA")}
              onChange={(e) =>
                setClient({ ...client, dateOfBirth: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-teal-500"
            />
            <p className="mt-1 text-xs text-slate-500">
              Date of birth
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Calculated age</p>
            <p className="font-semibold">
              {calculateAge(client.dateOfBirth) !== ""
                ? `${calculateAge(client.dateOfBirth)} years`
                : "Select date of birth"}
            </p>
          </div>

          <select
            required
            value={client.gender || ""}
            onChange={(e) =>
              setClient({ ...client, gender: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          >
            <option value="">Select gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
            <option>Prefer not to say</option>
          </select>

          <select
            required
            value={client.smoker || ""}
            onChange={(e) =>
              setClient({ ...client, smoker: e.target.value })
            }
            className="rounded-lg border border-slate-200 p-3"
          >
            <option value="">Smoker status</option>
            <option>Smoker</option>
            <option>Non-smoker</option>
          </select>

          {fields.slice(3).map((field) => (
            <input
              key={field.key}
              required={field.required}
              type={field.type || "text"}
              min={field.type === "number" ? "0" : undefined}
              placeholder={field.label}
              value={client[field.key] || ""}
              onChange={(e) =>
                setClient({ ...client, [field.key]: e.target.value })
              }
              className="min-w-0 rounded-lg border border-slate-200 p-3 outline-none focus:border-teal-500"
            />
          ))}
        </div>

        {renderPlanningNeeds(client, formType)}
      </>
    );
  }

  return (
    <div className="p-5 md:p-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Client Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor your client portfolio.
          </p>
        </div>

        <button
          onClick={() => {
            setNewClient({ ...emptyClient });
            setShowForm(true);
            setEditingClient(null);
          }}
          className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          <Plus size={18} />
          Add New Client
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <Users className="mb-3 text-teal-600" size={23} />
          <p className="text-sm text-slate-500">Total Registered Clients</p>
          <h3 className="mt-1 text-3xl font-bold">{clients.length}</h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <UserRound className="mb-3 text-blue-600" size={23} />
          <p className="text-sm text-slate-500">Active Clients</p>
          <h3 className="mt-1 text-3xl font-bold">
            {clients.filter((client) => client.status === "Active").length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <Users className="mb-3 text-orange-500" size={23} />
          <p className="text-sm text-slate-500">Pending Clients</p>
          <h3 className="mt-1 text-3xl font-bold">
            {clients.filter((client) => client.status === "Pending").length}
          </h3>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleAddClient}
          className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold">Register New Client</h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          {renderClientFields(newClient, setNewClient, "add")}

          <div className="mt-6 flex gap-3">
            <button
              type="submit"
              className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Save Client
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border px-5 py-3 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {editingClient && (
        <form
          onSubmit={handleUpdateClient}
          className="mb-6 rounded-xl border border-blue-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold">
              Edit Client: {editingClient.name}
            </h3>
            <button
              type="button"
              onClick={() => setEditingClient(null)}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          {renderClientFields(editingClient, setEditingClient, "edit")}

          <div className="mt-6 flex gap-3">
            <button
              type="submit"
              className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setEditingClient(null)}
              className="rounded-lg border px-5 py-3 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-3 rounded-lg border border-slate-200 px-3">
          <Search size={19} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clients by name, email, phone or advisor..."
            className="w-full py-3 text-sm outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-3">Client Name</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Email</th>
                <th className="p-3">Advisor</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredClients.map((client) => (
                <tr
                  key={client.id}
                  className="border-b border-slate-100 hover:bg-slate-50"
                >
                  <td className="p-3 font-semibold">{client.name}</td>
                  <td className="p-3">{client.phone}</td>
                  <td className="p-3">{client.email}</td>
                  <td className="p-3">{client.advisor}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        client.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {client.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <button
                        title="View client"
                        onClick={() => setSelectedClient(client)}
                        className="text-teal-600 hover:text-teal-800"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        title="Edit client"
                        onClick={() => {
                          setEditingClient({ ...client });
                          setShowForm(false);
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        title="Delete client"
                        onClick={() => handleDeleteClient(client)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredClients.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-500">
                    No clients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Client Profile</h2>
                <p className="text-sm text-slate-500">
                  Personal and financial information
                </p>
              </div>

              <button
                onClick={() => setSelectedClient(null)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="mb-4 text-lg font-semibold text-teal-700">
              {selectedClient.name}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Phone", selectedClient.phone],
                ["Email", selectedClient.email],
                ["Date of Birth", selectedClient.dateOfBirth],
                ["Age", calculateAge(selectedClient.dateOfBirth) + " years"],
                ["Gender", selectedClient.gender],
                ["Smoker Status", selectedClient.smoker],
                ["Occupation", selectedClient.occupation],
                ["Employer", selectedClient.employer],
                ["Education", selectedClient.education],
                ["Monthly Income", formatCurrency(selectedClient.monthlyIncome)],
                ["Monthly Budget", formatCurrency(selectedClient.monthlyBudget)],
                ["Assigned Advisor", selectedClient.advisor],
                ["Status", selectedClient.status],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="mt-1 font-medium">
                    {value || "Not provided"}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="mb-3 font-semibold">Financial Planning Needs</h4>
              <div className="flex flex-wrap gap-2">
                {(selectedClient.financialNeeds || []).length > 0 ? (
                  selectedClient.financialNeeds.map((need) => (
                    <span
                      key={need}
                      className="rounded-full bg-teal-100 px-3 py-2 text-sm text-teal-800"
                    >
                      {need}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    No financial needs recorded.
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedClient(null);
                setEditingClient({ ...selectedClient });
              }}
              className="mt-6 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Edit Client
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
