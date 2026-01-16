import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSavedScholarships, useRemoveSavedScholarship } from '../hooks/useSaved';
import { 
  Award, 
  Trash2, 
  ExternalLink, 
  Clock,
  DollarSign,
  Calendar,
  AlertCircle,
  Download,
  BookmarkCheck,
  Grid3x3,
  List,
  X
} from 'lucide-react';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function SavedScholarshipsPage() {
  const navigate = useNavigate();
  const { data: savedData, isLoading } = useSavedScholarships({ enabled: true });
  const removeScholarship = useRemoveSavedScholarship();
  
  const [viewMode, setViewMode] = useState('grid');
  const [toast, setToast] = useState(null);
  
  // State for the delete confirmation modal
  const [deleteModal, setDeleteModal] = useState({ 
    isOpen: false, 
    id: null, 
    name: null 
  });

  const savedScholarships = savedData?.data || [];

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Opens the modal instead of window.confirm
  const handleRemoveClick = (scholarshipId, scholarshipName) => {
    setDeleteModal({
      isOpen: true,
      id: scholarshipId,
      name: scholarshipName
    });
  };

  // Performs the actual deletion
  const handleConfirmRemove = async () => {
    if (!deleteModal.id) return;

    try {
      await removeScholarship.mutateAsync(deleteModal.id);
      showToast('Scholarship removed successfully');
      setDeleteModal({ isOpen: false, id: null, name: null });
    } catch (error) {
      showToast('Failed to remove scholarship');
    }
  };

  // Parse deadline string and return a Date object
  const parseDeadline = (deadlineStr) => {
    if (!deadlineStr) return null;
    
    try {
      let deadlineDate = new Date(deadlineStr);
      if (!isNaN(deadlineDate.getTime())) {
        return deadlineDate;
      }
      
      const now = new Date();
      const currentYear = now.getFullYear();
      deadlineDate = new Date(`${deadlineStr}, ${currentYear}`);
      
      if (isNaN(deadlineDate.getTime())) {
        return null;
      }
      
      if (deadlineDate < now) {
        deadlineDate = new Date(`${deadlineStr}, ${currentYear + 1}`);
      }
      
      return deadlineDate;
    } catch (error) {
      console.error('Error parsing deadline:', error);
      return null;
    }
  };

  // Calculate days until deadline
  const getDaysUntilDeadline = (deadlineStr) => {
    if (!deadlineStr) return null;
    
    const deadlineDate = parseDeadline(deadlineStr);
    if (!deadlineDate) return null;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    deadlineDate.setHours(0, 0, 0, 0);
    
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Format deadline for display
  const formatDeadline = (deadlineStr) => {
    if (!deadlineStr) return 'No deadline';
    
    const deadlineDate = parseDeadline(deadlineStr);
    if (!deadlineDate) {
      return deadlineStr;
    }
    
    return deadlineDate.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric'
    });
  };

  const stats = {
    total: savedScholarships.length,
    withDeadlines: savedScholarships.filter(s => s.deadline).length,
    urgent: savedScholarships.filter(s => {
      const days = getDaysUntilDeadline(s.deadline);
      return days !== null && days >= 0 && days <= 30;
    }).length,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div 
            className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4"
            style={{ borderColor: GOLD }}
          ></div>
          <p className="text-gray-600">Loading saved scholarships...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: NAVY }}>
              Saved Scholarships
            </h1>
            <p className="text-gray-600">
              {savedScholarships.length} {savedScholarships.length === 1 ? 'scholarship' : 'scholarships'} saved
            </p>
          </div>
          
          {savedScholarships.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 border border-gray-300 rounded-lg p-1">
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

        {savedScholarships.length > 0 && (
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-lg p-4" style={{ backgroundColor: '#e8eef3' }}>
              <div className="flex items-center gap-2 mb-1">
                <Award className="h-4 w-4" style={{ color: NAVY }} />
                <span className="text-sm text-gray-600">Total Saved</span>
              </div>
              <div className="text-2xl font-bold" style={{ color: NAVY }}>
                {stats.total}
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-orange-600" />
                <span className="text-sm text-gray-600">With Deadlines</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.withDeadlines}</div>
            </div>
            
            <div className="bg-red-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <span className="text-sm text-gray-600">Next 30 Days</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stats.urgent}</div>
            </div>
          </div>
        )}
      </div>

      {/* Scholarships List */}
      {savedScholarships.length > 0 ? (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-4'}>
          {savedScholarships.map((scholarship) => {
            const daysUntil = getDaysUntilDeadline(scholarship.deadline);
            const isUrgent = daysUntil !== null && daysUntil >= 0 && daysUntil <= 30;
            
            return (
              <div
                key={scholarship.scholarshipId}
                className={`bg-white rounded-xl border p-6 hover:shadow-lg transition-shadow ${
                  isUrgent ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: '#faf6ed' }}>
                        <Award className="h-5 w-5" style={{ color: GOLD }} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-1" style={{ color: NAVY }}>
                          {scholarship.scholarshipName}
                        </h3>
                        {scholarship.provider && scholarship.provider !== 'N/A' && (
                          <p className="text-sm text-gray-600">{scholarship.provider}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mt-3">
                      {scholarship.amount && scholarship.amount !== 'N/A' && (
                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="h-4 w-4 text-gray-600" />
                          <span className="font-semibold" style={{ color: NAVY }}>
                            {scholarship.amount}
                          </span>
                        </div>
                      )}
                      
                      {scholarship.deadline && (
                        <div className={`flex items-center gap-2 text-sm ${
                          isUrgent ? 'text-orange-600 font-medium' : 'text-gray-600'
                        }`}>
                          <Clock className="h-4 w-4" />
                          <span>
                            {daysUntil !== null && daysUntil >= 0 
                              ? `${daysUntil} day${daysUntil !== 1 ? 's' : ''} left` 
                              : formatDeadline(scholarship.deadline)}
                          </span>
                        </div>
                      )}
                    </div>

                    {isUrgent && (
                      <div className="mt-3 flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-2 rounded-lg text-sm font-medium">
                        <AlertCircle className="h-4 w-4" />
                        Apply soon - deadline approaching!
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleRemoveClick(scholarship.scholarshipId, scholarship.scholarshipName)}
                    disabled={removeScholarship.isPending}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                    title="Remove from saved"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => navigate(`/scholarships/${scholarship.scholarshipId}`)}
                    className="flex-1 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2"
                    style={{ backgroundColor: NAVY }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0f2537'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = NAVY}
                  >
                    View details
                    <ExternalLink className="h-4 w-4" />
                  </button>
                  {scholarship.deadline && daysUntil !== null && daysUntil >= 0 && (
                    <button 
                      className="px-4 py-2 border rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
                      style={{ borderColor: GOLD, color: GOLD }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#faf6ed'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <Calendar className="h-4 w-4" />
                      Add reminder
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: '#faf6ed' }}
          >
            <Award className="h-10 w-10" style={{ color: GOLD }} />
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>
            No saved scholarships yet
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start saving scholarships to track deadlines and stay organized with your applications.
          </p>
          <button
            onClick={() => navigate('/scholarships')}
            className="text-white px-6 py-3 rounded-lg transition-colors font-medium inline-flex items-center gap-2"
            style={{ backgroundColor: GOLD }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c49d2e'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = GOLD}
          >
            <Award className="h-5 w-5" />
            Explore Scholarships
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
              <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>Remove Scholarship?</h3>
              <p className="text-gray-600">
                Are you sure you want to remove <span className="font-semibold">{deleteModal.name}</span> from your saved scholarships?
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
                disabled={removeScholarship.isPending}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                {removeScholarship.isPending ? 'Removing...' : 'Remove'}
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