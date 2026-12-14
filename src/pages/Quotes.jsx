
import { useState } from "react";
import {
  Search,
  Plus,
  FileText,
  Pencil,
  Trash2,
  X,
  Calculator,
  CheckCircle,
  Clock,
} from "lucide-react";

const emptyQuote = {
  client: "",
  phone: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  smoker: "",
  occupation: "",
  education: "",
  advisor: "",
  product: "Life Cover",
  benefitAmount: "",
  monthlyBudget: "",
  monthlyPremium: "",
  quoteReference: "",
  status: "Draft",
  notes: "",
};

const products = [
  "Life Cover",
  "Critical Illness Cover",
  "Disability Cover",
  "Retrenchment Cover",
  "Education Planning",
  "Tax-Free Savings",
  "Investment",
  "Retirement Annuity",
  "Estate Planning / Wills",
  "Business Assurance",
];

const initialQuotes = [
  {
    id: 1,
    client: "Thabo Mokoena",
    phone: "071 234 5678",
    email: "thabo@example.com",
    dateOfBirth: "1985-05-12",
    gender: "Male",
    smoker: "No",
    occupation: "Teacher",
    education: "Degree",
    advisor: "Malebo Mabela",
    product: "Life Cover",
    benefitAmount: "500000",
    monthlyBudget: "500",
    monthlyPremium: "420",
    quoteReference: "AF-001",
    status: "Sent",
    notes: "Discussed life cover options.",
  },
  {
    id: 2,
    client: "Nomsa Dlamini",
    phone: "072 345 6789",
    email: "nomsa@example.com",
    dateOfBirth: "1990-08-20",
    gender: "Female",
    smoker: "No",
    occupation: "Nurse",
    education: "Diploma",
    advisor: "Malebo Mabela",
    product: "Education Planning",
    benefitAmount: "200000",
    monthlyBudget: "1000",
    monthlyPremium: "",
    quoteReference: "AF-002",
    status: "Draft",
    notes: "Preparing education options.",
  },
];

function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return "";

  const birthDate = new Date(dateOfBirth + "T00:00:00");
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const birthdayHasPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());

  if (!birthdayHasPassed) age--;

  return age >= 0 ? age : "";
}

function formatCurrency(value) {
  if (value === "" || value === null || value === undefined) {
    return "Not entered";
  }

  return Number(value).toLocaleString("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 2,
  });
}

export default function Quotes() {
  const [quotes, setQuotes] = useState(initialQuotes);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyQuote);

  const draftCount = quotes.filter((q) => q.status === "Draft").length;
  const sentCount = quotes.filter((q) => q.status === "Sent").length;
  const acceptedCount = quotes.filter((q) => q.status === "Accepted").length;

  const filteredQuotes = quotes.filter((quote) => {
    const matchesSearch =
      quote.client.toLowerCase().includes(search.toLowerCase()) ||
      quote.phone.toLowerCase().includes(search.toLowerCase()) ||
      quote.advisor.toLowerCase().includes(search.toLowerCase()) ||
      quote.product.toLowerCase().includes(search.toLowerCase()) ||
      quote.quoteReference.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || quote.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyQuote);
    setShowForm(true);
  };

  const openEditForm = (quote) => {
    setEditingId(quote.id);
    setFormData({ ...quote });
    setSelectedQuote(null);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setQuotes((previous) =>
        previous.map((quote) =>
          quote.id === editingId
            ? { ...formData, id: editingId }
            : quote
        )
      );
    } else {
      setQuotes((previous) => [
        ...previous,
        { ...formData, id: Date.now() },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyQuote);
  };

  const updateStatus = (id, status) => {
    setQuotes((previous) =>
      previous.map((quote) =>
        quote.id === id ? { ...quote, status } : quote
      )
    );
  };

  const deleteQuote = (id) => {
    if (window.confirm("Are you sure you want to delete this quotation?")) {
      setQuotes((previous) =>
        previous.filter((quote) => quote.id !== id)
      );
      setSelectedQuote(null);
    }
  };

  const statusStyle = (status) => {
    const styles = {
      Draft: "bg-gray-100 text-gray-700",
      Sent: "bg-blue-100 text-blue-700",
      Accepted: "bg-green-100 text-green-700",
      Declined: "bg-red-100 text-red-700",
      Pending: "bg-yellow-100 text-yellow-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="p-5 md:p-8 space-y-6">
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quotes</h1>
          <p className="text-gray-500 mt-1">
            Capture client details and manage quotation requests.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
        >
          <Plus size={18} />
          Create New Quote
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Quotes"
          value={quotes.length}
          icon={<FileText />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Draft Quotes"
          value={draftCount}
          icon={<Clock />}
          color="bg-gray-100 text-gray-600"
        />

        <StatCard
          title="Sent Quotes"
          value={sentCount}
          icon={<FileText />}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Accepted Quotes"
          value={acceptedCount}
          icon={<CheckCircle />}
          color="bg-green-100 text-green-600"
        />
      </div>

      {/* Quote form */}
      {showForm && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {editingId ? "Edit Quote" : "Create New Quote"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Capture the client's information and quotation requirements.
              </p>
            </div>

            <button
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-red-500"
            >
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Client information */}
            <FormSection title="1. Client Information">
              <FormField label="Full Name">
                <input
                  required
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Phone Number">
                <input
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Email Address">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Date of Birth">
                <input
                  required
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  className="quote-input"
                />
              </FormField>

              <FormField label="Age (Automatically Calculated)">
                <input
                  readOnly
                  value={
                    formData.dateOfBirth
                      ? calculateAge(formData.dateOfBirth) + " years"
                      : ""
                  }
                  placeholder="Age will appear here"
                  className="quote-input bg-gray-50"
                />
              </FormField>

              <FormField label="Gender">
                <select
                  required
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="quote-input"
                >
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                  <option>Prefer not to say</option>
                </select>
              </FormField>

              <FormField label="Smoker Status">
                <select
                  required
                  name="smoker"
                  value={formData.smoker}
                  onChange={handleChange}
                  className="quote-input"
                >
                  <option value="">Select smoker status</option>
                  <option>No</option>
                  <option>Yes</option>
                  <option>Ex-smoker</option>
                </select>
              </FormField>

              <FormField label="Occupation">
                <input
                  required
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  placeholder="Enter occupation"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Highest Education Level">
                <select
                  required
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  className="quote-input"
                >
                  <option value="">Select education level</option>
                  <option>Below Matric</option>
                  <option>Matric</option>
                  <option>Certificate</option>
                  <option>Diploma</option>
                  <option>Degree</option>
                  <option>Postgraduate</option>
                  <option>Other</option>
                </select>
              </FormField>

              <FormField label="Assigned Financial Advisor">
                <input
                  required
                  name="advisor"
                  value={formData.advisor}
                  onChange={handleChange}
                  placeholder="Enter advisor name"
                  className="quote-input"
                />
              </FormField>
            </FormSection>

            {/* Product information */}
            <FormSection title="2. Product and Financial Requirements">
              <FormField label="Product">
                <select
                  required
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="quote-input"
                >
                  {products.map((product) => (
                    <option key={product}>{product}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Benefit / Investment Amount (R)">
                <input
                  type="number"
                  min="0"
                  name="benefitAmount"
                  value={formData.benefitAmount}
                  onChange={handleChange}
                  placeholder="e.g. 500000"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Client's Monthly Budget (R)">
                <input
                  required
                  type="number"
                  min="0"
                  name="monthlyBudget"
                  value={formData.monthlyBudget}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Actual Quoted Monthly Premium (R)">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  name="monthlyPremium"
                  value={formData.monthlyPremium}
                  onChange={handleChange}
                  placeholder="Enter premium from official quotation"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Quotation Reference">
                <input
                  name="quoteReference"
                  value={formData.quoteReference}
                  onChange={handleChange}
                  placeholder="Enter quotation reference"
                  className="quote-input"
                />
              </FormField>

              <FormField label="Quotation Status">
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="quote-input"
                >
                  <option>Draft</option>
                  <option>Pending</option>
                  <option>Sent</option>
                  <option>Accepted</option>
                  <option>Declined</option>
                </select>
              </FormField>
            </FormSection>

            {/* Notes */}
            <FormSection title="3. Additional Notes">
              <div className="md:col-span-2">
                <FormField label="Client Requirements and Notes">
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Record client needs, questions and quotation details..."
                    className="quote-input"
                  />
                </FormField>
              </div>
            </FormSection>

            <div className="flex flex-col sm:flex-row justify-end gap-3">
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
                {editingId ? "Save Changes" : "Save Quote"}
              </button>
            </div>
          </form>

          <p className="text-xs text-gray-500 mt-4">
            Premiums must be obtained from the insurer's approved quotation
            process. This page does not calculate or guarantee insurance rates.
          </p>
        </div>
      )}

      {/* Search and filters */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, advisor, product or reference..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none"
        >
          <option value="All">All statuses</option>
          <option>Draft</option>
          <option>Pending</option>
          <option>Sent</option>
          <option>Accepted</option>
          <option>Declined</option>
        </select>
      </div>

      {/* Quotes table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Quotation Records</h2>
          <p className="text-sm text-gray-500 mt-1">
            {filteredQuotes.length} quotations displayed
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4">Client</th>
                <th className="p-4">Product</th>
                <th className="p-4">Benefit Amount</th>
                <th className="p-4">Monthly Budget</th>
                <th className="p-4">Premium</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredQuotes.map((quote) => (
                <tr
                  key={quote.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4">
                    <button
                      onClick={() => setSelectedQuote(quote)}
                      className="text-left font-medium text-blue-700 hover:underline"
                    >
                      {quote.client}
                    </button>
                    <p className="text-xs text-gray-500">
                      {quote.advisor}
                    </p>
                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {quote.product}
                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {formatCurrency(quote.benefitAmount)}
                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {formatCurrency(quote.monthlyBudget)}
                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {formatCurrency(quote.monthlyPremium)}
                  </td>

                  <td className="p-4">
                    <select
                      value={quote.status}
                      onChange={(e) =>
                        updateStatus(quote.id, e.target.value)
                      }
                      className={`text-xs font-medium rounded-full px-3 py-2 border-0 ${statusStyle(
                        quote.status
                      )}`}
                    >
                      <option>Draft</option>
                      <option>Pending</option>
                      <option>Sent</option>
                      <option>Accepted</option>
                      <option>Declined</option>
                    </select>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditForm(quote)}
                        title="Edit quote"
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => deleteQuote(quote.id)}
                        title="Delete quote"
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredQuotes.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-10 text-center text-gray-500">
                    No quotations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Client quote details */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Quotation Details
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedQuote.quoteReference || "No reference entered"}
                </p>
              </div>

              <button
                onClick={() => setSelectedQuote(null)}
                className="text-gray-500 hover:text-red-500"
              >
                <X />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Detail label="Client" value={selectedQuote.client} />
              <Detail label="Phone" value={selectedQuote.phone} />
              <Detail label="Email" value={selectedQuote.email} />
              <Detail
                label="Date of Birth"
                value={selectedQuote.dateOfBirth}
              />
              <Detail
                label="Age"
                value={
                  calculateAge(selectedQuote.dateOfBirth) + " years"
                }
              />
              <Detail label="Gender" value={selectedQuote.gender} />
              <Detail label="Smoker Status" value={selectedQuote.smoker} />
              <Detail label="Occupation" value={selectedQuote.occupation} />
              <Detail
                label="Education"
                value={selectedQuote.education}
              />
              <Detail label="Advisor" value={selectedQuote.advisor} />
              <Detail label="Product" value={selectedQuote.product} />
              <Detail
                label="Benefit Amount"
                value={formatCurrency(selectedQuote.benefitAmount)}
              />
              <Detail
                label="Monthly Budget"
                value={formatCurrency(selectedQuote.monthlyBudget)}
              />
              <Detail
                label="Quoted Premium"
                value={formatCurrency(selectedQuote.monthlyPremium)}
              />
              <Detail
                label="Status"
                value={selectedQuote.status}
              />
              <Detail
                label="Quotation Reference"
                value={selectedQuote.quoteReference}
              />
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium text-gray-500 mb-1">
                Additional Notes
              </p>
              <p className="text-gray-800 whitespace-pre-wrap">
                {selectedQuote.notes || "No notes recorded."}
              </p>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => openEditForm(selectedQuote)}
                className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
              >
                <Pencil size={16} />
                Edit Quote
              </button>
            </div>
          </div>
        </div>
      )}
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

function FormSection({ title, children }) {
  return (
    <section>
      <h3 className="font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {children}
      </div>
    </section>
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

function Detail({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-800 mt-1">
        {value || "Not provided"}
      </p>
    </div>
  );
}
