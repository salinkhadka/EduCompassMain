import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSavedUniversities, useRemoveSavedUniversity } from '../hooks/useSaved';
import { 
  MapPin, 
  DollarSign, 
  Trash2, 
  ExternalLink, 
  Grid3x3, 
  List,
  BookmarkCheck,
  TrendingUp,
  Download,
  Users,
  Award,
  GraduationCap,
  Globe,
  X
} from 'lucide-react';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function SavedUniversitiesPage() {
  const navigate = useNavigate();
  const { data: savedData, isLoading } = useSavedUniversities({ enabled: true });
  const removeUniversity = useRemoveSavedUniversity();
  
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');
  const [toast, setToast] = useState(null);

  // State for the delete confirmation modal
  const [deleteModal, setDeleteModal] = useState({ 
    isOpen: false, 
    id: null, 
    name: null 
  });

  const savedUniversities = savedData?.data || [];

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Opens the modal instead of window.confirm
  const handleRemoveClick = (universityId, universityName) => {
    setDeleteModal({
      isOpen: true,
      id: universityId,
      name: universityName
    });
  };

  // Performs the actual deletion
  const handleConfirmRemove = async () => {
    if (!deleteModal.id) return;

    try {
      await removeUniversity.mutateAsync(deleteModal.id);
      showToast('University removed successfully');
      setDeleteModal({ isOpen: false, id: null, name: null });
    } catch (error) {
      showToast('Failed to remove university');
    }
  };

  // Sort universities
  let sortedUniversities = [...savedUniversities];
  sortedUniversities.sort((a, b) => {
    const uniA = typeof a.universityId === 'object' ? a.universityId : null;
    const uniB = typeof b.universityId === 'object' ? b.universityId : null;
    
    switch (sortBy) {
      case 'name':
        return (uniA?.name || a.universityName || '').localeCompare(uniB?.name || b.universityName || '');
      case 'ranking':
        return (uniA?.ranking || 9999) - (uniB?.ranking || 9999);
      case 'tuition':
        return (uniA?.tuitionMin || 0) - (uniB?.tuitionMin || 0);
      default: // recent
        return 0;
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div 
            className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4"
            style={{ borderColor: GOLD }}
          ></div>
          <p className="text-gray-600">Loading saved universities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: NAVY }}>
              Saved Universities
            </h1>
            <p className="text-gray-600">
              {savedUniversities.length} {savedUniversities.length === 1 ? 'university' : 'universities'} saved
            </p>
          </div>
          
          {savedUniversities.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/compare')}
                className="px-4 py-2 border rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
                style={{ borderColor: NAVY, color: NAVY }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <TrendingUp className="h-4 w-4" />
                New comparison
              </button>
              {/* <button 
                className="px-4 py-2 text-white rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
                style={{ backgroundColor: GOLD }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c49d2e'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = GOLD}
              >
                <Download className="h-4 w-4" />
                Export
              </button> */}
            </div>
          )}
        </div>

        {savedUniversities.length > 0 && (
          <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
              style={{ 
                '--tw-ring-color': GOLD
              }}
            >
              <option value="recent">Recently Added</option>
              <option value="name">Name (A-Z)</option>
              <option value="ranking">Ranking</option>
              <option value="tuition">Tuition (Low to High)</option>
            </select>

            {/* View Mode */}
            <div className="flex items-center gap-1 border border-gray-300 rounded-lg p-1 ml-auto">
              <button
                onClick={() => setViewMode('grid')}
                className="p-2 rounded transition-colors"
                style={{
                  backgroundColor: viewMode === 'grid' ? '#e8eef3' : 'transparent',
                  color: viewMode === 'grid' ? NAVY : '#6b7280'
                }}
                onMouseEnter={(e) => {
                  if (viewMode !== 'grid') e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  if (viewMode !== 'grid') e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <Grid3x3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className="p-2 rounded transition-colors"
                style={{
                  backgroundColor: viewMode === 'list' ? '#e8eef3' : 'transparent',
                  color: viewMode === 'list' ? NAVY : '#6b7280'
                }}
                onMouseEnter={(e) => {
                  if (viewMode !== 'list') e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  if (viewMode !== 'list') e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Universities List */}
      {sortedUniversities.length > 0 ? (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-4'}>
          {sortedUniversities.map((item) => {
            const university = typeof item.universityId === 'object' ? item.universityId : null;
            const universityId = university?._id || item.universityId;
            const name = university?.name || item.universityName || 'Unknown University';
            const country = university?.country || item.country || 'Unknown';
            const city = university?.city || '';
            
            return (
              <div
                key={universityId}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2" style={{ color: NAVY }}>
                      {name}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                      <MapPin className="h-4 w-4" />
                      <span>{city && `${city}, `}{country}</span>
                    </div>

                    {university && (
                      <>
                        {/* Key Stats Row */}
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          {university.ranking && (
                            <div className="flex items-center gap-2">
                              <Award className="h-4 w-4" style={{ color: GOLD }} />
                              <span className="text-sm">
                                <span className="font-semibold">#{university.ranking}</span>
                                <span className="text-gray-600"> Global</span>
                              </span>
                            </div>
                          )}
                          
                          {university.acceptanceRate && (
                            <div className="flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-green-600" />
                              <span className="text-sm">
                                <span className="font-semibold">{university.acceptanceRate}%</span>
                                <span className="text-gray-600"> acceptance</span>
                              </span>
                            </div>
                          )}
                          
                          {university.totalStudents && (
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-purple-600" />
                              <span className="text-sm">
                                <span className="font-semibold">{university.totalStudents.toLocaleString()}</span>
                                <span className="text-gray-600"> students</span>
                              </span>
                            </div>
                          )}
                          
                          {university.internationalStudentsPercentage && (
                            <div className="flex items-center gap-2">
                              <Globe className="h-4 w-4 text-orange-600" />
                              <span className="text-sm">
                                <span className="font-semibold">{university.internationalStudentsPercentage}%</span>
                                <span className="text-gray-600"> intl.</span>
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {university.type && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {university.type}
                            </span>
                          )}
                          <span 
                            className="px-2 py-1 rounded text-xs font-medium"
                            style={{ backgroundColor: '#e8eef3', color: NAVY }}
                          >
                            Research University
                          </span>
                        </div>

                        {/* Tuition */}
                        {university.tuitionMin && (
                          <div className="flex items-center gap-2 text-sm mb-4 p-3 bg-gray-50 rounded-lg">
                            <DollarSign className="h-4 w-4 text-gray-600" />
                            <div>
                              <span className="font-semibold" style={{ color: NAVY }}>
                                ${university.tuitionMin.toLocaleString()} - ${university.tuitionMax?.toLocaleString()}
                              </span>
                              <span className="text-gray-600"> / year</span>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => handleRemoveClick(universityId, name)}
                    disabled={removeUniversity.isPending}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                    title="Remove from saved"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => navigate(`/universities/${universityId}`)}
                    className="flex-1 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2"
                    style={{ backgroundColor: NAVY }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0f2537'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = NAVY}
                  >
                    <ExternalLink className="h-4 w-4" />
                    View details
                  </button>
                  <button 
                    className="px-4 py-2 border rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
                    style={{ borderColor: GOLD, color: GOLD }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#faf6ed';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <TrendingUp className="h-4 w-4" />
                    Compare
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: '#e8eef3' }}
          >
            <BookmarkCheck className="h-10 w-10" style={{ color: NAVY }} />
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>
            No saved universities yet
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start building your university list by saving institutions you're interested in. You can compare them later!
          </p>
          <button
            onClick={() => navigate('/universities')}
            className="text-white px-6 py-3 rounded-lg transition-colors font-medium inline-flex items-center gap-2"
            style={{ backgroundColor: GOLD }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c49d2e'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = GOLD}
          >
            <GraduationCap className="h-5 w-5" />
            Browse Universities
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-fade-in relative">
            <button 
              onClick={() => setDeleteModal({ isOpen: false, id: null, name: null })}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4 text-red-600">
                <Trash2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>Remove University?</h3>
              <p className="text-gray-600">
                Are you sure you want to remove <span className="font-semibold">{deleteModal.name}</span> from your saved universities?
              </p>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeleteModal({ isOpen: false, id: null, name: null })}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRemove}
                disabled={removeUniversity.isPending}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                {removeUniversity.isPending ? 'Removing...' : 'Remove'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div 
          className="fixed bottom-8 left-1/2 -translate-x-1/2 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in"
          style={{ backgroundColor: NAVY }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}