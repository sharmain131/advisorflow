
import { useState } from "react";
import { User, Save, Camera } from "lucide-react";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Team Manager",
    email: "advisor@example.com",
    phone: "",
    role: "Financial Advisor",
    company: "AdvisorFlow",
  });

  const [photo, setPhoto] = useState("");

  const updateField = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      alert("Please choose an image smaller than 3MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSave = (event) => {
    event.preventDefault();
    alert("Profile updated for this session.");
  };

  return (
    <div className="p-5 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Account Settings
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage your profile information.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-teal-100 text-teal-700">
            {photo ? (
              <img
                src={photo}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <User size={35} />
            )}
          </div>

          <label className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50">
            <Camera size={16} className="mr-2 inline" />
            Upload picture
            <input
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {[
            ["name", "Full name"],
            ["email", "Email address"],
            ["phone", "Phone number"],
            ["role", "Position"],
            ["company", "Company"],
          ].map(([field, label]) => (
            <div key={field}>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {label}
              </label>

              <input
                type="text"
                value={profile[field]}
                onChange={(event) =>
                  updateField(field, event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-teal-500"
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="mt-6 flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          <Save size={18} />
          Save Profile
        </button>
      </form>

      <p className="mt-4 text-xs text-slate-500">
        Profile changes are currently stored in temporary app state.
        Permanent saving will require a database.
      </p>
    </div>
  );
}
