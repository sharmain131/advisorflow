
import { useState } from "react";
import {
  Search,
  Plus,
  CalendarDays,
  Clock,
  CheckCircle,
  X,
  Pencil,
  Trash2,
  Users,
  CalendarCheck,
} from "lucide-react";

const emptyAppointment = {
  client: "",
  phone: "",
  advisor: "",
  date: "",
  time: "",
  type: "Financial Needs Analysis",
  location: "",
  status: "Upcoming",
  notes: "",
};

const appointmentTypes = [
  "Financial Needs Analysis",
  "Life Cover Consultation",
  "Education Planning",
  "Retirement Planning",
  "Investment Consultation",
  "Policy Review",
  "Follow-up Meeting",
  "Other",
];

const initialAppointments = [
  {
    id: 1,
    client: "Thabo Mokoena",
    phone: "071 234 5678",
    advisor: "Malebo Mabela",
    date: "2026-12-09",
    time: "09:00",
    type: "Financial Needs Analysis",
    location: "Office",
    status: "Upcoming",
    notes: "Discuss life cover and retirement planning.",
  },
  {
    id: 2,
    client: "Nomsa Dlamini",
    phone: "072 345 6789",
    advisor: "Malebo Mabela",
    date: "2026-12-10",
    time: "11:00",
    type: "Education Planning",
    location: "Online",
    status: "Upcoming",
    notes: "Discuss education options for children.",
  },
  {
    id: 3,
    client: "Sipho Nkosi",
    phone: "073 456 7890",
    advisor: "John Smith",
    date: "2026-12-11",
    time: "14:00",
    type: "Policy Review",
    location: "Client's Office",
    status: "Completed",
    notes: "Annual policy review.",
  },
];

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date + "T00:00:00").toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyAppointment);

  const today = new Date().toISOString().split("T")[0];

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.client.toLowerCase().includes(search.toLowerCase()) ||
      appointment.advisor.toLowerCase().includes(search.toLowerCase()) ||
      appointment.type.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || appointment.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const upcoming = appointments.filter(
    (a) => a.status === "Upcoming"
  ).length;

  const completed = appointments.filter(
    (a) => a.status === "Completed"
  ).length;

  const cancelled = appointments.filter(
    (a) => a.status === "Cancelled"
  ).length;

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyAppointment);
    setShowForm(true);
  };

  const openEditForm = (appointment) => {
    setEditingId(appointment.id);
    setFormData({ ...appointment });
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
      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment.id === editingId
            ? { ...formData, id: editingId }
            : appointment
        )
      );
    } else {
      setAppointments((previous) => [
        ...previous,
        { ...formData, id: Date.now() },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyAppointment);
  };

  const updateStatus = (id, status) => {
    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status }
          : appointment
      )
    );
  };

  const deleteAppointment = (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      setAppointments((previous) =>
        previous.filter((appointment) => appointment.id !== id)
      );
    }
  };

  const statusStyle = (status) => {
    const styles = {
      Upcoming: "bg-blue-100 text-blue-700",
      Completed: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
      Rescheduled: "bg-purple-100 text-purple-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="p-5 md:p-8 space-y-6">
      {/* Page heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Appointments
          </h1>
          <p className="text-gray-500 mt-1">
            Manage and track your client meetings.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
        >
          <Plus size={18} />
          Schedule Appointment
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Appointments"
          value={appointments.length}
          icon={<CalendarDays />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Upcoming"
          value={upcoming}
          icon={<Clock />}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Completed"
          value={completed}
          icon={<CheckCircle />}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Cancelled"
          value={cancelled}
          icon={<CalendarCheck />}
          color="bg-red-100 text-red-600"
        />
      </div>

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
            placeholder="Search client, advisor or appointment..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none"
        >
          <option value="All">All statuses</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Rescheduled">Rescheduled</option>
        </select>
      </div>

      {/* Appointment form */}
      {showForm && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              {editingId ? "Edit Appointment" : "Schedule New Appointment"}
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

              <FormField label="Appointment Type">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="form-input"
                >
                  {appointmentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Appointment Date">
                <input
                  required
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="form-input"
                />
              </FormField>

              <FormField label="Appointment Time">
                <input
                  required
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="form-input"
                />
              </FormField>

              <FormField label="Location">
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Office, Online or Client location"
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
                  <option>Upcoming</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                  <option>Rescheduled</option>
                </select>
              </FormField>
            </div>

            <FormField label="Appointment Notes">
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Add meeting notes..."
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
                {editingId ? "Save Changes" : "Save Appointment"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Appointments table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Appointment Schedule
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {filteredAppointments.length} appointments displayed
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4">Client</th>
                <th className="p-4">Advisor</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Appointment Type</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr
                  key={appointment.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4">
                    <p className="font-medium text-gray-800">
                      {appointment.client}
                    </p>
                    <p className="text-xs text-gray-500">
                      {appointment.phone}
                    </p>
                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {appointment.advisor}
                  </td>

                  <td className="p-4">
                    <p className="text-sm text-gray-800">
                      {formatDate(appointment.date)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {appointment.time}
                    </p>
                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {appointment.type}
                  </td>

                  <td className="p-4">
                    <select
                      value={appointment.status}
                      onChange={(e) =>
                        updateStatus(appointment.id, e.target.value)
                      }
                      className={`text-xs font-medium rounded-full px-3 py-2 border-0 ${statusStyle(
                        appointment.status
                      )}`}
                    >
                      <option>Upcoming</option>
                      <option>Completed</option>
                      <option>Cancelled</option>
                      <option>Rescheduled</option>
                    </select>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditForm(appointment)}
                        title="Edit appointment"
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => deleteAppointment(appointment.id)}
                        title="Delete appointment"
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="p-10 text-center text-gray-500"
                  >
                    No appointments found.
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
