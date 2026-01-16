import React from "react";
import { DollarSign, Home, TrendingUp, Calculator } from "lucide-react";

export default function TuitionTab({ university }) {
  const hasLivingCost =
    university.livingCostMin || university.livingCostMax;
  const hasTuition = university.tuitionMin || university.tuitionMax;

  const avgTuition = hasTuition
    ? (university.tuitionMin + university.tuitionMax) / 2
    : 0;
  const avgLiving = hasLivingCost
    ? (university.livingCostMin + university.livingCostMax) / 2
    : 0;
  const totalAvg = avgTuition + avgLiving;

  return (
    <div className="space-y-6">
      {/* Tuition Fees */}
      {hasTuition && (
        <div className="bg-white p-6 rounded-xl border">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="text-blue-600" size={24} />
            <h2 className="text-2xl font-bold">Tuition Fees (Annual)</h2>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Minimum</p>
              <p className="text-3xl font-bold text-blue-600">
                ${university.tuitionMin?.toLocaleString()}
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Maximum</p>
              <p className="text-3xl font-bold text-blue-600">
                ${university.tuitionMax?.toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600">
            * Tuition fees vary by program. Check individual program pages for
            exact costs.
          </p>
        </div>
      )}

      {/* Living Costs */}
      {hasLivingCost && (
        <div className="bg-white p-6 rounded-xl border">
          <div className="flex items-center gap-3 mb-4">
            <Home className="text-green-600" size={24} />
            <h2 className="text-2xl font-bold">Living Costs (Annual)</h2>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Minimum</p>
              <p className="text-3xl font-bold text-green-600">
                ${university.livingCostMin?.toLocaleString()}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Maximum</p>
              <p className="text-3xl font-bold text-green-600">
                ${university.livingCostMax?.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Living costs typically include:</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
              <li>• Accommodation</li>
              <li>• Food & groceries</li>
              <li>• Transportation</li>
              <li>• Books & supplies</li>
              <li>• Health insurance</li>
              <li>• Personal expenses</li>
            </ul>
          </div>
        </div>
      )}

      {/* Total Estimated Cost */}
      {hasTuition && hasLivingCost && (
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-xl">
          <div className="flex items-center gap-3 mb-4">
            <Calculator size={24} />
            <h2 className="text-2xl font-bold">Total Estimated Annual Cost</h2>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-blue-100 text-sm mb-1">Minimum</p>
              <p className="text-2xl font-bold">
                ${(university.tuitionMin + university.livingCostMin).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-blue-100 text-sm mb-1">Average</p>
              <p className="text-2xl font-bold">${totalAvg.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm mb-1">Maximum</p>
              <p className="text-2xl font-bold">
                ${(university.tuitionMax + university.livingCostMax).toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-blue-100 text-sm mt-4">
            💡 This includes tuition fees and living expenses for one academic year
          </p>
        </div>
      )}

      {/* Financial Aid Note */}
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>💰 Financial Aid Available:</strong> Check the Scholarships tab
          to explore funding opportunities that can significantly reduce your costs.
        </p>
      </div>
    </div>
  );
}