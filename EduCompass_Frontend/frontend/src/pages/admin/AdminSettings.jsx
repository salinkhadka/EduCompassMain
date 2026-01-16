import React, { useContext } from 'react';
import { AuthContext } from '../../auth/AuthProvider.jsx';
import { User, Mail, Shield } from 'lucide-react';

const AdminSettings = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Account Settings</h2>

      {/* Profile Information */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">Profile Information</h3>
        
        <div className="space-y-4">
          {/* Username */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <User size={16} />
              Username
            </label>
            <input
              type="text"
              value={user?.username || ''}
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
            />
          </div>

          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Mail size={16} />
              Email
            </label>
            <input
              type="email"
              value={user?.email || ''}
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
            />
          </div>

          {/* Role */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Shield size={16} />
              Role
            </label>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-lg font-medium">
                {user?.role || 'admin'}
              </span>
              <p className="text-sm text-gray-500">
                Administrator account with full access
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            <strong>Note:</strong> Account settings are read-only. Contact system administrator to update your profile information.
          </p>
        </div>
      </div>

      {/* Account Statistics */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Account Details</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Account Type</span>
            <span className="text-sm font-medium text-gray-800">Administrator</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Access Level</span>
            <span className="text-sm font-medium text-gray-800">Full Access</span>
          </div>
          
          {user?.createdAt && (
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Member Since</span>
              <span className="text-sm font-medium text-gray-800">
                {new Date(user.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          )}
          
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-gray-600">Status</span>
            <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* Permissions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Administrator Permissions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'View Dashboard Analytics',
            'Manage Users',
            'Create & Edit Universities',
            'Delete Universities',
            'Create & Edit Scholarships',
            'Delete Scholarships',
            'View System Logs',
            'Manage Admin Settings'
          ].map((permission, idx) => (
            <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm text-gray-700">{permission}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;