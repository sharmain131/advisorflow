
import { useState } from "react";
import {
  Search,
  Plus,
  Phone,
  CalendarDays,
  Clock,
  CheckCircle,
  AlertCircle,
  Pencil,
  Trash2,
  X,
  MessageSquare,
  User,
} from "lucide-react";

const emptyFollowUp = {
  client: "",
  phone: "",
  advisor: "",
  date: "",
  time: "",
  type: "Phone Call",
  notes: "",
  nextAction: "",
  status: "Pending",
};

const initialFollowUps = [
  {
    id: 1,
    client: "Thabo Mokoena",
    phone: "071 234 5678",
    advisor: "Malebo Mabela",
    date: "2026-12-07",
    time: "09:00",
    type: "Phone Call",
    notes: "Discuss life cover quotation.",
    nextAction: "Confirm preferred cover amount.",
    status: "Pending",
  },
  {
    id: 2,
    client: "Nomsa Dlamini",
    phone: "072 345 6789",
    advisor: "Malebo Mabela",
    date: "2026-12-08",
    time: "10:00",
    type: "WhatsApp",
    notes: "Follow up on education plan.",
    nextAction: "Discuss monthly contribution.",
    status: "Pending",
  },
  {
    id: 3,
    client: "Sipho Nkosi",
    phone: "073 456 7890",
    advisor: "John Smith",
    date: "2026-12-10",
    time: "14:00",
    type: "Phone Call",
    notes: "Retirement planning discussion.",
    nextAction: "Arrange appointment.",
    status: "Pending",
  },
  {
    id: 4,
    client: "Lerato Molefe",
    phone: "074 567 8901",
    advisor: "Mary Jones",
    date: "2026-12-08",
    time: "11:00",
    type: "Email",
    notes: "Sent investment information.",
    nextAction: "Check if client has questions.",
    status: "Completed",
  },
];

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(date) {
  if (!date) return "-";

  return new Date(date + "T00:00:00").toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function FollowUps() {
  const [followUps, setFollowUps] = useState(initialFollowUps);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyFollowUp);

  const today = getToday();

  const pending = followUps.filter(
    (item) => item.status === "Pending"
  );

  const overdue = pending.filter((item) => item.date < today);

  const dueToday = pending.filter(
    (item) => item.date === today
  );

  const upcoming = pending.filter(
    (item) => item.date > today
  );

  const completed = followUps.filter(
    (item) => item.status === "Completed"
  );

  const filteredFollowUps = followUps.filter((item) => {
    const matchesSearch =
      item.client.toLowerCase().includes(search.toLowerCase()) ||
      item.phone.toLowerCase().includes(search.toLowerCase()) ||
      item.advisor.toLowerCase().includes(search.toLowerCase()) ||
      item.notes.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || item.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyFollowUp);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setFormData({ ...item });
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setFollowUps((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...formData, id: editingId }
            : item
        )
      );
    } else {
      setFollowUps((previous) => [
        ...previous,
        { ...formData, id: Date.now() },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyFollowUp);
  };

  const updateStatus = (id, status) => {
    setFollowUps((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const deleteFollowUp = (id) => {
    if (window.confirm("Are you sure you want to delete this follow-up?")) {
      setFollowUps((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const getFollowUpStatus = (item) => {
    if (item.status === "Completed") return "Completed";
    if (item.status === "Cancelled") return "Cancelled";
    if (item.date < today) return "Overdue";
    if (item.date === today) return "Due Today";
    return "Upcoming";
  };

  const statusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Completed: "bg-green-100 text-green-700",
      Cancelled: "bg-gray-100 text-gray-600",
      Overdue: "bg-red-100 text-red-700",
      "Due Today": "bg-orange-100 text-orange-700",
      Upcoming: "bg-blue-100 text-blue-700",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="p-5 md:p-8 space-y-6">
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Follow-ups
          </h1>
          <p className="text-gray-500 mt-1">
            Keep track of client communication and follow-up activities.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Follow-up
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Overdue"
          value={overdue.length}
          icon={<AlertCircle />}
          color="bg-red-100 text-red-600"
        />

        <StatCard
          title="Due Today"
          value={dueToday.length}
          icon={<Clock />}
          color="bg-orange-100 text-orange-600"
        />

        <StatCard
          title="Upcoming"
          value={upcoming.length}
          icon={<CalendarDays />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Completed"
          value={completed.length}
          icon={<CheckCircle />}
          color="bg-green-100 text-green-600"
        />
      </div>

      {/* Follow-up form */}
      {showForm && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              {editingId ? "Edit Follow-up" : "Add New Follow-up"}
            </h2>

            <button
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-red-500"
            >
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Client Name">
                <input
                  required
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  placeholder="Enter client name"
                  className="form-input"
                />
              </FormField>

              <FormField label="Phone Number">
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="form-input"
                />
              </FormField>

              <FormField label="Assigned Advisor">
                <input
                  required
                  name="advisor"
                  value={formData.advisor}
                  onChange={handleChange}
                  placeholder="Enter advisor name"
                  className="form-input"
                />
              </FormField>

              <FormField label="Follow-up Type">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option>Phone Call</option>
                  <option>WhatsApp</option>
                  <option>Email</option>
                  <option>Office Meeting</option>
                  <option>Online Meeting</option>
                </select>
              </FormField>

              <FormField label="Follow-up Date">
                <input
                  required
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="form-input"
                />
              </FormField>

              <FormField label="Follow-up Time">
                <input
                  required
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="form-input"
                />
              </FormField>

              <FormField label="Status">
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option>Pending</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </FormField>
            </div>

            <FormField label="Follow-up Notes">
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                placeholder="What did you discuss or what needs to be discussed?"
                className="form-input"
              />
            </FormField>

            <FormField label="Next Action Required">
              <textarea
                name="nextAction"
                value={formData.nextAction}
                onChange={handleChange}
                rows="2"
                placeholder="What should happen next?"
                className="form-input"
              />
            </FormField>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-3 rounded-xl border border-gray-200 text-gray-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
              >
                {editingId ? "Save Changes" : "Save Follow-up"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and filter */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, phone, advisor or notes..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none"
        >
          <option value="All">All follow-ups</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Follow-ups table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Follow-up Schedule
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {filteredFollowUps.length} follow-ups displayed
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4">Client</th>
                <th className="p-4">Advisor</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Type</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredFollowUps.map((item) => {
                const displayStatus = getFollowUpStatus(item);

                return (
                  <tr
                    key={item.id}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="p-4">
                      <p className="font-medium text-gray-800">
                        {item.client}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.phone}
                      </p>
                    </td>

                    <td className="p-4 text-sm text-gray-600">
                      {item.advisor}
                    </td>

                    <td className="p-4">
                      <p className="text-sm text-gray-800">
                        {formatDate(item.date)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.time}
                      </p>
                    </td>

                    <td className="p-4 text-sm text-gray-600">
                      {item.type}
                    </td>

                    <td className="p-4">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          updateStatus(item.id, e.target.value)
                        }
                        className={`text-xs font-medium rounded-full px-3 py-2 border-0 ${statusStyle(
                          displayStatus
                        )}`}
                      >
                        <option>Pending</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>

                      {item.status === "Pending" && (
                        <p className="text-xs text-gray-400 mt-1">
                          {displayStatus}
                        </p>
                      )}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(item)}
                          title="Edit follow-up"
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => deleteFollowUp(item.id)}
                          title="Delete follow-up"
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredFollowUps.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="p-10 text-center text-gray-500"
                  >
                    No follow-ups found.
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

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 mt-2">
          {value}
        </h3>
      </div>

      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}
