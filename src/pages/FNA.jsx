
import { useState } from "react";
import {
  Plus,
  Search,
  ClipboardList,
  Users,
  Wallet,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  Pencil,
  Trash2,
  X,
  Eye,
  CheckCircle,
} from "lucide-react";

const emptyFNA = {
  client: "",
  advisor: "",
  assessmentDate: new Date().toISOString().split("T")[0],
  monthlyIncome: "",
  monthlyExpenses: "",
  monthlyDebt: "",
  dependants: "",
  existingLifeCover: "",
  existingDisabilityCover: "No",
  existingCriticalIllnessCover: "No",
  emergencySavings: "",
  educationNeeds: "No",
  educationBudget: "",
  retirementSavings: "",
  retirementContribution: "",
  investmentGoals: "",
  financialGoals: "",
  notes: "",
};

const money = (value) =>
  Number(value || 0).toLocaleString("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 2,
  });

const initialAssessments = [
  {
    id: 1,
    client: "Thabo Mokoena",
    advisor: "Malebo Mabela",
    assessmentDate: "2026-12-08",
    monthlyIncome: "25000",
    monthlyExpenses: "12000",
    monthlyDebt: "4000",
    dependants: "2",
    existingLifeCover: "200000",
    existingDisabilityCover: "No",
    existingCriticalIllnessCover: "No",
    emergencySavings: "5000",
    educationNeeds: "Yes",
    educationBudget: "1500",
    retirementSavings: "50000",
    retirementContribution: "1000",
    investmentGoals: "Long-term wealth creation",
    financialGoals: "Protect family and save for children's education",
    notes: "Review existing life cover and retirement contributions.",
  },
];

function generateRecommendations(data) {
  const recommendations = [];

  const income = Number(data.monthlyIncome || 0);
  const expenses = Number(data.monthlyExpenses || 0);
  const debt = Number(data.monthlyDebt || 0);
  const dependants = Number(data.dependants || 0);
  const lifeCover = Number(data.existingLifeCover || 0);
  const emergencySavings = Number(data.emergencySavings || 0);
  const retirementContribution = Number(
    data.retirementContribution || 0
  );

  if (dependants > 0) {
    recommendations.push({
      title: "Life Cover Review",
      reason:
        "The client has financial dependants. Review whether existing life cover could help protect them.",
      product: "Life Cover",
    });
  }

  if (dependants > 0 && data.existingDisabilityCover === "No") {
    recommendations.push({
      title: "Disability Cover Review",
      reason:
        "Assess how the client's income and dependants would be affected if they could no longer work.",
      product: "Disability Cover",
    });
  }

  if (dependants > 0 && data.existingCriticalIllnessCover === "No") {
    recommendations.push({
      title: "Critical Illness Cover Review",
      reason:
        "Explore whether additional protection against specified critical illnesses is appropriate.",
      product: "Critical Illness Cover",
    });
  }

  if (lifeCover === 0 && dependants > 0) {
    recommendations.push({
      title: "Assess Existing Protection",
      reason:
        "No existing life cover amount was recorded. Establish the client's protection needs.",
      product: "Life Cover",
    });
  }

  if (data.educationNeeds === "Yes") {
    recommendations.push({
      title: "Education Planning",
      reason:
        "The client has education funding needs. Review the time horizon and affordable monthly contribution.",
      product: "Education Planning",
    });
  }

  if (retirementContribution === 0) {
    recommendations.push({
      title: "Retirement Planning",
      reason:
        "No current monthly retirement contribution was recorded. Assess retirement goals and available options.",
      product: "Retirement Annuity / Retirement Planning",
    });
  } else {
    recommendations.push({
      title: "Review Retirement Progress",
      reason:
        "Compare current retirement savings and contributions with the client's desired retirement income.",
      product: "Retirement Planning",
    });
  }

  if (emergencySavings < expenses * 3 && expenses > 0) {
    recommendations.push({
      title: "Emergency Savings",
      reason:
        "Current recorded emergency savings are below three months of expenses. Discuss an appropriate emergency fund.",
      product: "Savings Planning",
    });
  }

  if (income > 0 && expenses + debt >= income) {
    recommendations.push({
      title: "Cash Flow Review",
      reason:
        "Recorded expenses and debt repayments are equal to or greater than income. Review affordability and budget.",
      product: "Budget Planning",
    });
  }

  if (data.investmentGoals.trim()) {
    recommendations.push({
      title: "Investment Planning",
      reason:
        "The client has stated investment goals. Assess risk profile, time horizon and affordability before recommending a solution.",
      product: "Investments",
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      title: "Complete Financial Review",
      reason:
        "Gather more information about the client's protection, savings and retirement objectives.",
      product: "Financial Planning",
    });
  }

  return recommendations;
}

export default function FNA() {
  const [assessments, setAssessments] = useState(initialAssessments);
  const [formData, setFormData] = useState(emptyFNA);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [search, setSearch] = useState("");

  const filteredAssessments = assessments.filter(
    (item) =>
      item.client.toLowerCase().includes(search.toLowerCase()) ||
      item.advisor.toLowerCase().includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setEditingId(null);
    setFormData({
      ...emptyFNA,
      assessmentDate: new Date().toISOString().split("T")[0],
    });
    setShowForm(true);
    setSelectedAssessment(null);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setFormData({ ...item });
    setShowForm(true);
    setSelectedAssessment(null);
  };

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const assessment = {
      ...formData,
      id: editingId || Date.now(),
    };

    if (editingId) {
      setAssessments((previous) =>
        previous.map((item) =>
          item.id === editingId ? assessment : item
        )
      );
    } else {
      setAssessments((previous) => [...previous, assessment]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyFNA);
  };

  const deleteAssessment = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this FNA assessment?"
      )
    ) {
      setAssessments((previous) =>
        previous.filter((item) => item.id !== id)
      );
      setSelectedAssessment(null);
    }
  };

  const totalAssessments = assessments.length;

  const openFormRecommendations = generateRecommendations(formData);

  const monthlySurplus =
    Number(formData.monthlyIncome || 0) -
    Number(formData.monthlyExpenses || 0) -
    Number(formData.monthlyDebt || 0);

  return (
    <div className="p-5 md:p-8 space-y-6">
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Financial Needs Analysis
          </h1>
          <p className="text-gray-500 mt-1">
            Assess client needs, financial position and planning priorities.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
        >
          <Plus size={18} />
          New FNA Assessment
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard
          title="Total Assessments"
          value={totalAssessments}
          icon={<ClipboardList />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Clients Assessed"
          value={totalAssessments}
          icon={<Users />}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Planning Areas"
          value="10"
          icon={<TrendingUp />}
          color="bg-green-100 text-green-600"
        />
      </div>

      {/* Assessment form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {editingId ? "Edit FNA Assessment" : "New FNA Assessment"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Complete the client's financial information.
              </p>
            </div>

            <button
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-red-500"
            >
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <Section title="1. Client Information" icon={<Users />}>
              <Field label="Client Full Name">
                <input
                  required
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  placeholder="Enter client name"
                  className="fna-input"
                />
              </Field>

              <Field label="Financial Advisor">
                <input
                  required
                  name="advisor"
                  value={formData.advisor}
                  onChange={handleChange}
                  placeholder="Enter advisor name"
                  className="fna-input"
                />
              </Field>

              <Field label="Assessment Date">
                <input
                  required
                  type="date"
                  name="assessmentDate"
                  value={formData.assessmentDate}
                  onChange={handleChange}
                  className="fna-input"
                />
              </Field>

              <Field label="Number of Dependants">
                <input
                  type="number"
                  min="0"
                  name="dependants"
                  value={formData.dependants}
                  onChange={handleChange}
                  placeholder="e.g. 2"
                  className="fna-input"
                />
              </Field>
            </Section>

            <Section title="2. Monthly Financial Position" icon={<Wallet />}>
              <Field label="Monthly Income (R)">
                <input
                  required
                  type="number"
                  min="0"
                  name="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                  placeholder="e.g. 25000"
                  className="fna-input"
                />
              </Field>

              <Field label="Monthly Expenses (R)">
                <input
                  required
                  type="number"
                  min="0"
                  name="monthlyExpenses"
                  value={formData.monthlyExpenses}
                  onChange={handleChange}
                  placeholder="e.g. 12000"
                  className="fna-input"
                />
              </Field>

              <Field label="Monthly Debt Repayments (R)">
                <input
                  type="number"
                  min="0"
                  name="monthlyDebt"
                  value={formData.monthlyDebt}
                  onChange={handleChange}
                  placeholder="e.g. 4000"
                  className="fna-input"
                />
              </Field>

              <Field label="Emergency Savings (R)">
                <input
                  type="number"
                  min="0"
                  name="emergencySavings"
                  value={formData.emergencySavings}
                  onChange={handleChange}
                  placeholder="e.g. 15000"
                  className="fna-input"
                />
              </Field>

              <div className="md:col-span-2 bg-blue-50 rounded-xl p-4">
                <p className="text-sm text-blue-700">
                  Estimated monthly surplus / shortfall
                </p>
                <h3
                  className={`text-2xl font-bold mt-1 ${
                    monthlySurplus < 0
                      ? "text-red-600"
                      : "text-blue-800"
                  }`}
                >
                  {money(monthlySurplus)}
                </h3>
                <p className="text-xs text-blue-600 mt-1">
                  Income minus expenses and debt repayments.
                </p>
              </div>
            </Section>

            <Section title="3. Existing Risk Protection" icon={<ShieldCheck />}>
              <Field label="Existing Life Cover (R)">
                <input
                  type="number"
                  min="0"
                  name="existingLifeCover"
                  value={formData.existingLifeCover}
                  onChange={handleChange}
                  placeholder="e.g. 500000"
                  className="fna-input"
                />
              </Field>

              <Field label="Existing Disability Cover">
                <select
                  name="existingDisabilityCover"
                  value={formData.existingDisabilityCover}
                  onChange={handleChange}
                  className="fna-input"
                >
                  <option>No</option>
                  <option>Yes</option>
                  <option>Unknown</option>
                </select>
              </Field>

              <Field label="Existing Critical Illness Cover">
                <select
                  name="existingCriticalIllnessCover"
                  value={formData.existingCriticalIllnessCover}
                  onChange={handleChange}
                  className="fna-input"
                >
                  <option>No</option>
                  <option>Yes</option>
                  <option>Unknown</option>
                </select>
              </Field>
            </Section>

            <Section title="4. Education Planning" icon={<GraduationCap />}>
              <Field label="Does the client have education funding needs?">
                <select
                  name="educationNeeds"
                  value={formData.educationNeeds}
                  onChange={handleChange}
                  className="fna-input"
                >
                  <option>No</option>
                  <option>Yes</option>
                  <option>Not sure</option>
                </select>
              </Field>

              <Field label="Desired Monthly Education Contribution (R)">
                <input
                  type="number"
                  min="0"
                  name="educationBudget"
                  value={formData.educationBudget}
                  onChange={handleChange}
                  placeholder="e.g. 1000"
                  className="fna-input"
                />
              </Field>
            </Section>

            <Section title="5. Retirement Planning" icon={<TrendingUp />}>
              <Field label="Current Retirement Savings (R)">
                <input
                  type="number"
                  min="0"
                  name="retirementSavings"
                  value={formData.retirementSavings}
                  onChange={handleChange}
                  placeholder="e.g. 100000"
                  className="fna-input"
                />
              </Field>

              <Field label="Current Monthly Retirement Contribution (R)">
                <input
                  type="number"
                  min="0"
                  name="retirementContribution"
                  value={formData.retirementContribution}
                  onChange={handleChange}
                  placeholder="e.g. 1500"
                  className="fna-input"
                />
              </Field>
            </Section>

            <Section title="6. Investment and Financial Goals" icon={<TrendingUp />}>
              <div className="md:col-span-2">
                <Field label="Investment Goals">
                  <textarea
                    rows="3"
                    name="investmentGoals"
                    value={formData.investmentGoals}
                    onChange={handleChange}
                    placeholder="e.g. Wealth creation, property, emergency savings..."
                    className="fna-input"
                  />
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label="Other Financial Goals">
                  <textarea
                    rows="3"
                    name="financialGoals"
                    value={formData.financialGoals}
                    onChange={handleChange}
                    placeholder="What does the client want to achieve financially?"
                    className="fna-input"
                  />
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label="Advisor Notes">
                  <textarea
                    rows="3"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Add observations and discussion notes..."
                    className="fna-input"
                  />
                </Field>
              </div>
            </Section>

            {/* Recommendations preview */}
            <div className="border border-blue-100 bg-blue-50 rounded-2xl p-5">
              <h3 className="font-bold text-gray-800 mb-2">
                Preliminary Planning Suggestions
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                These suggestions update as you complete the assessment.
                They are prompts for professional review, not final advice.
              </p>

              <div className="space-y-3">
                {openFormRecommendations.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 border border-blue-100"
                  >
                    <p className="font-semibold text-gray-800">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {item.reason}
                    </p>
                    <p className="text-xs text-blue-700 mt-2">
                      Planning area: {item.product}
                    </p>
                  </div>
                ))}
              </div>
            </div>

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
                {editingId ? "Update Assessment" : "Save Assessment"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client or financial advisor..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Assessment records */}
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Client FNA Assessments
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {filteredAssessments.length} assessments displayed
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4">Client</th>
                <th className="p-4">Advisor</th>
                <th className="p-4">Monthly Income</th>
                <th className="p-4">Dependants</th>
                <th className="p-4">Assessment Date</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAssessments.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4 font-medium text-gray-800">
                    {item.client}
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {item.advisor}
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {money(item.monthlyIncome)}
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {item.dependants || "0"}
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {item.assessmentDate}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        title="View assessment"
                        onClick={() => setSelectedAssessment(item)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit assessment"
                        onClick={() => openEditForm(item)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        title="Delete assessment"
                        onClick={() => deleteAssessment(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAssessments.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-10 text-center text-gray-500">
                    No FNA assessments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View assessment */}
      {selectedAssessment && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Financial Needs Analysis
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedAssessment.client}
                </p>
              </div>

              <button
                onClick={() => setSelectedAssessment(null)}
                className="text-gray-500 hover:text-red-500"
              >
                <X />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Detail label="Advisor" value={selectedAssessment.advisor} />
              <Detail label="Assessment Date" value={selectedAssessment.assessmentDate} />
              <Detail label="Monthly Income" value={money(selectedAssessment.monthlyIncome)} />
              <Detail label="Monthly Expenses" value={money(selectedAssessment.monthlyExpenses)} />
              <Detail label="Monthly Debt" value={money(selectedAssessment.monthlyDebt)} />
              <Detail label="Dependants" value={selectedAssessment.dependants} />
              <Detail label="Existing Life Cover" value={money(selectedAssessment.existingLifeCover)} />
              <Detail label="Disability Cover" value={selectedAssessment.existingDisabilityCover} />
              <Detail label="Critical Illness Cover" value={selectedAssessment.existingCriticalIllnessCover} />
              <Detail label="Emergency Savings" value={money(selectedAssessment.emergencySavings)} />
              <Detail label="Education Needs" value={selectedAssessment.educationNeeds} />
              <Detail label="Education Budget" value={money(selectedAssessment.educationBudget)} />
              <Detail label="Retirement Savings" value={money(selectedAssessment.retirementSavings)} />
              <Detail label="Retirement Contribution" value={money(selectedAssessment.retirementContribution)} />
            </div>

            <div className="mt-6 space-y-4">
              <Detail
                label="Investment Goals"
                value={selectedAssessment.investmentGoals}
              />
              <Detail
                label="Other Financial Goals"
                value={selectedAssessment.financialGoals}
              />
              <Detail label="Advisor Notes" value={selectedAssessment.notes} />
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-gray-800 mb-3">
                Preliminary Planning Suggestions
              </h3>

              <div className="space-y-3">
                {generateRecommendations(selectedAssessment).map(
                  (item, index) => (
                    <div
                      key={index}
                      className="bg-blue-50 border border-blue-100 rounded-xl p-4"
                    >
                      <p className="font-semibold text-gray-800">
                        {item.title}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {item.reason}
                      </p>
                      <p className="text-xs text-blue-700 mt-2">
                        {item.product}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => openEditForm(selectedAssessment)}
                className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
              >
                <Pencil size={16} />
                Edit Assessment
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500">
        Planning suggestions are preliminary prompts only. A qualified
        advisor must verify client information, needs, affordability,
        suitability and applicable regulatory requirements before making
        any recommendation.
      </p>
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

function Section({ title, icon, children }) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-4 text-gray-800">
        <span className="text-blue-600">{icon}</span>
        <h3 className="font-semibold">{title}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {children}
      </div>
    </section>
  );
}

function Field({ label, children }) {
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
      <p className="text-sm font-medium text-gray-800 mt-1 whitespace-pre-wrap">
        {value || "Not provided"}
      </p>
    </div>
  );
}
