import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import {
  useUniversities,
  useCreateUniversity,
  useUpdateUniversity,
  useDeleteUniversity,
} from "../../hooks/useUniversities";

const AdminUniversities = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    uniId: "",
    name: "",
    tagline: "",
    description: "",
    type: "Public",
    website: "",
    country: "",
    city: "",
    ranking: "",
    acceptanceRate: "",
    tuitionMin: "",
    tuitionMax: "",
  });

  // =====================
  // QUERIES & MUTATIONS
  // =====================
const { data, isLoading, error } = useUniversities({ page: 1, limit: 1000 });

  const createMutation = useCreateUniversity();
  const updateMutation = useUpdateUniversity();
  const deleteMutation = useDeleteUniversity();

  const universities = data?.data || [];

  // =====================
  // HELPERS
  // =====================
  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      uniId: "",
      name: "",
      tagline: "",
      description: "",
      type: "Public",
      website: "",
      country: "",
      city: "",
      ranking: "",
      acceptanceRate: "",
      tuitionMin: "",
      tuitionMax: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.uniId.trim() ||
      !formData.name.trim() ||
      !formData.country.trim() ||
      !formData.city.trim()
    ) {
      alert("Please fill required fields");
      return;
    }

    const payload = {
      ...formData,
      ranking: formData.ranking ? Number(formData.ranking) : undefined,
      acceptanceRate: formData.acceptanceRate
        ? Number(formData.acceptanceRate)
        : undefined,
      tuitionMin: formData.tuitionMin
        ? Number(formData.tuitionMin)
        : undefined,
      tuitionMax: formData.tuitionMax
        ? Number(formData.tuitionMax)
        : undefined,
    };

    if (editingId) {
      updateMutation.mutate(
        { id: editingId, ...payload },
        {
          onSuccess: () => {
            alert("University updated successfully");
            resetForm();
          },
          onError: (err) =>
            alert(err?.response?.data?.message || "Update failed"),
        }
      );
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => {
          alert("University created successfully");
          resetForm();
        },
        onError: (err) =>
          alert(err?.response?.data?.message || "Create failed"),
      });
    }
  };

  const handleEdit = (u) => {
    setEditingId(u._id);
    setFormData({
      uniId: u.uniId || "",
      name: u.name || "",
      tagline: u.tagline || "",
      description: u.description || "",
      type: u.type || "Public",
      website: u.website || "",
      country: u.country || "",
      city: u.city || "",
      ranking: u.ranking || "",
      acceptanceRate: u.acceptanceRate || "",
      tuitionMin: u.tuitionMin || "",
      tuitionMax: u.tuitionMax || "",
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this university? This action cannot be undone."
      )
    ) {
      deleteMutation.mutate(id, {
        onSuccess: () => alert("University deleted successfully"),
        onError: () => alert("Delete failed"),
      });
    }
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        Error loading universities
      </div>
    );
  }

  // =====================
  // UI (UNCHANGED)
  // =====================
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Universities</h2>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#1a3a52] text-white rounded-lg hover:bg-[#2a4a62]"
        >
          <Plus size={20} /> Add University
        </button>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl overflow-y-auto">
            <div className="flex justify-between mb-4">
              <h3 className="text-xl font-bold">
                {editingId ? "Edit" : "Add"} University
              </h3>
              <button onClick={resetForm}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                placeholder="University ID *"
                value={formData.uniId}
                onChange={(e) =>
                  setFormData({ ...formData, uniId: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
              />

              <input
                placeholder="University Name *"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
              />

              <input
                placeholder="Tagline"
                value={formData.tagline}
                onChange={(e) =>
                  setFormData({ ...formData, tagline: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
              />

              <textarea
                placeholder="Description"
                rows="3"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Country *"
                  value={formData.country}
                  onChange={(e) =>
                    setFormData({ ...formData, country: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                />
                <input
                  placeholder="City *"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Ranking"
                  type="number"
                  value={formData.ranking}
                  onChange={(e) =>
                    setFormData({ ...formData, ranking: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                />
                <input
                  placeholder="Acceptance Rate %"
                  type="number"
                  value={formData.acceptanceRate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      acceptanceRate: e.target.value,
                    })
                  }
                  className="border px-3 py-2 rounded"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Min Tuition"
                  type="number"
                  value={formData.tuitionMin}
                  onChange={(e) =>
                    setFormData({ ...formData, tuitionMin: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                />
                <input
                  placeholder="Max Tuition"
                  type="number"
                  value={formData.tuitionMax}
                  onChange={(e) =>
                    setFormData({ ...formData, tuitionMax: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#1a3a52] text-white py-2 rounded"
                >
                  {editingId ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-200 px-4 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isLoading ? (
          <p>Loading...</p>
        ) : universities.length === 0 ? (
          <p>No universities found</p>
        ) : (
          universities.map((u) => (
            <div key={u._id} className="bg-white p-5 rounded shadow">
              <h3 className="font-bold">{u.name}</h3>
              <p className="text-sm text-gray-600">
                {u.country}, {u.city}
              </p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleEdit(u)}
                  className="flex-1 bg-blue-500 text-white py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(u._id)}
                  className="bg-red-500 text-white px-3 rounded"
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

export default AdminUniversities;
