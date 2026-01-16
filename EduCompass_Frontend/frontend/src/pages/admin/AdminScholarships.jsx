import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import {
  useScholarships,
  useCreateScholarship,
  useUpdateScholarship,
  useDeleteScholarship,
} from "../../hooks/useScholarships";

const AdminScholarships = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    scholarshipId: "",
    name: "",
    provider: "",
    amount: "",
    deadline: "",
    overview: "",
    eligibility: [],
    universityId: "",
    courseIds: [],
    logo: null,
  });

  const { data, isLoading, error } = useScholarships({ page: 1, limit: 1000 });
  const createMutation = useCreateScholarship();
  const updateMutation = useUpdateScholarship();
  const deleteMutation = useDeleteScholarship();

  const scholarships = data?.data || [];

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      scholarshipId: "",
      name: "",
      provider: "",
      amount: "",
      deadline: "",
      overview: "",
      eligibility: [],
      universityId: "",
      courseIds: [],
      logo: null,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      alert("Please enter a scholarship name");
      return;
    }

    if (!formData.scholarshipId?.trim()) {
      alert("Please enter a scholarship ID");
      return;
    }

    if (!formData.provider?.trim()) {
      alert("Please enter a provider");
      return;
    }

    // Create FormData for multipart/form-data submission
    const formDataToSend = new FormData();
    
    // Add required fields
    formDataToSend.append("scholarshipId", formData.scholarshipId.trim());
    formDataToSend.append("name", formData.name.trim());
    formDataToSend.append("provider", formData.provider.trim());
    
    // Add optional text fields - only if they have values
    if (formData.amount?.trim()) {
      formDataToSend.append("amount", formData.amount.trim());
    }
    if (formData.deadline?.trim()) {
      formDataToSend.append("deadline", formData.deadline.trim());
    }
    if (formData.overview?.trim()) {
      formDataToSend.append("overview", formData.overview.trim());
    }
    
    // Add universityId only if it's a valid ObjectId (24 hex characters)
    if (formData.universityId?.trim() && /^[0-9a-fA-F]{24}$/.test(formData.universityId.trim())) {
      formDataToSend.append("universityId", formData.universityId.trim());
    }
    
    // Add arrays - filter empty values
    const eligibilityFiltered = formData.eligibility.filter((el) => el?.trim() !== "");
    const courseIdsFiltered = formData.courseIds.filter(
      (id) => id?.trim() !== "" && /^[0-9a-fA-F]{24}$/.test(id.trim())
    );
    
    eligibilityFiltered.forEach((item) => {
      formDataToSend.append("eligibility", item.trim());
    });
    
    courseIdsFiltered.forEach((id) => {
      formDataToSend.append("courseIds", id.trim());
    });
    
    // Add logo file if present
    if (formData.logo instanceof File) {
      formDataToSend.append("logo", formData.logo);
    }

    if (editingId) {
      updateMutation.mutate(
        { id: editingId, data: formDataToSend },
        {
          onSuccess: () => {
            alert("Scholarship updated successfully");
            resetForm();
          },
          onError: (err) =>
            alert(err?.response?.data?.message || "Failed to update scholarship"),
        }
      );
    } else {
      createMutation.mutate(formDataToSend, {
        onSuccess: () => {
          alert("Scholarship created successfully");
          resetForm();
        },
        onError: (err) =>
          alert(err?.response?.data?.message || "Failed to create scholarship"),
      });
    }
  };

  const handleEdit = (sch) => {
    setEditingId(sch._id);
    setFormData({
      scholarshipId: sch.scholarshipId || "",
      name: sch.name || "",
      provider: sch.provider || "",
      amount: sch.amount || "",
      deadline: sch.deadline || "",
      overview: sch.overview || "",
      eligibility: sch.eligibility || [],
      universityId: sch.universityId?._id || sch.universityId || "",
      courseIds: (sch.courseIds || []).map(c => c._id || c),
      logo: null,
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this scholarship? This action cannot be undone."
      )
    ) {
      deleteMutation.mutate(id, {
        onSuccess: () => alert("Scholarship deleted successfully"),
        onError: (err) =>
          alert(err?.response?.data?.message || "Failed to delete scholarship"),
      });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      setFormData({ ...formData, logo: file });
    }
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        Error loading scholarships: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Scholarships</h2>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#1a3a52] text-white rounded-lg hover:bg-[#2a4a62] transition-colors"
        >
          <Plus size={20} /> Add Scholarship
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{editingId ? "Edit" : "Add"} Scholarship</h3>
              <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scholarship ID *
                </label>
                <input
                  type="text"
                  value={formData.scholarshipId}
                  onChange={(e) => setFormData({ ...formData, scholarshipId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="e.g., sch_us_001"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Provider *</label>
                <input
                  type="text"
                  value={formData.provider}
                  onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                <input
                  type="text"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="e.g., $10,000 - $13,500 per year"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                <input
                  type="text"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="e.g., May 31 or 2025-05-31"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Overview</label>
                <textarea
                  rows={3}
                  value={formData.overview}
                  onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  placeholder="Brief description of the scholarship..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Logo Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                {formData.logo instanceof File && (
                  <p className="text-sm text-gray-600 mt-1">Selected: {formData.logo.name}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">Max size: 5MB. Supported formats: JPG, PNG, GIF</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  University ID (Optional)
                </label>
                <input
                  type="text"
                  value={formData.universityId}
                  onChange={(e) => setFormData({ ...formData, universityId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="24-character MongoDB ObjectId (leave empty if not applicable)"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave empty if scholarship is not tied to a specific university
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course IDs (Optional)
                </label>
                <input
                  type="text"
                  value={formData.courseIds.join(", ")}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      courseIds: e.target.value.split(",").map((v) => v.trim()),
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Comma-separated MongoDB ObjectIds"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate multiple IDs with commas
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Eligibility Criteria
                </label>
                <input
                  type="text"
                  value={formData.eligibility.join(", ")}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      eligibility: e.target.value.split(",").map((v) => v.trim()),
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="e.g., GPA 3.5+, International students, Under 25 years"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate multiple criteria with commas
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={createMutation.isLoading || updateMutation.isLoading}
                  className="flex-1 px-4 py-2 bg-[#1a3a52] text-white rounded-lg hover:bg-[#2a4a62] disabled:opacity-50 transition-colors"
                >
                  {editingId
                    ? updateMutation.isLoading
                      ? "Updating..."
                      : "Update Scholarship"
                    : createMutation.isLoading
                    ? "Creating..."
                    : "Create Scholarship"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a3a52]" />
          </div>
        ) : scholarships.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No scholarships found. Click "Add Scholarship" to create one.
          </div>
        ) : (
          scholarships.map((sch) => (
            <div
              key={sch._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              {sch.logo && (
                <img 
                  src={`/uploads/${sch.logo}`} 
                  alt={sch.name} 
                  className="mb-3 w-24 h-24 object-contain rounded bg-gray-50" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <h3 className="font-bold text-lg text-gray-800 mb-2">{sch.name}</h3>
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-medium">ID:</span> {sch.scholarshipId}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-medium">Provider:</span> {sch.provider}
              </p>
              {sch.amount && (
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Amount:</span> {sch.amount}
                </p>
              )}
              {sch.deadline && (
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Deadline:</span> {sch.deadline}
                </p>
              )}
              {sch.overview && (
                <p className="text-sm text-gray-500 mb-3 line-clamp-3">{sch.overview}</p>
              )}
              {sch.eligibility && sch.eligibility.length > 0 && (
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">Eligibility:</span>
                  <ul className="list-disc list-inside ml-2 mt-1">
                    {sch.eligibility.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="text-xs">{item}</li>
                    ))}
                    {sch.eligibility.length > 3 && (
                      <li className="text-xs text-gray-400">+{sch.eligibility.length - 3} more</li>
                    )}
                  </ul>
                </div>
              )}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleEdit(sch)}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(sch._id)}
                  disabled={deleteMutation.isLoading}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminScholarships;