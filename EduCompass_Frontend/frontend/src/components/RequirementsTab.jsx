import React from "react";
import {
    GraduationCap,
    Languages,
    FileText,
    Calendar,
    CheckCircle,
} from "lucide-react";

export default function RequirementsTab({ university }) {
    const hasAcademic =
        university.academicRequirements && university.academicRequirements.length > 0;
    const hasLanguage =
        university.languageRequirements && university.languageRequirements.length > 0;
    const hasOther =
        university.otherRequirements && university.otherRequirements.length > 0;
    const hasDeadlines =
        university.applicationDeadlines &&
        university.applicationDeadlines.length > 0;

    return (
        <div className="space-y-6">
            {/* Academic Requirements */}
            {hasAcademic && (
                <div className="bg-white p-6 rounded-xl border">
                    <div className="flex items-center gap-3 mb-4">
                        <GraduationCap className="text-blue-600" size={24} />
                        <h2 className="text-xl font-bold">Academic Requirements</h2>
                    </div>
                    <ul className="space-y-3">
                        {university.academicRequirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                                <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                                <span className="text-gray-700">{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Language Requirements */}
            {hasLanguage && (
                <div className="bg-white p-6 rounded-xl border">
                    <div className="flex items-center gap-3 mb-4">
                        <Languages className="text-purple-600" size={24} />
                        <h2 className="text-xl font-bold">Language Requirements</h2>
                    </div>
                    <ul className="space-y-3">
                        {university.languageRequirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                                <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                                <span className="text-gray-700">{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Other Requirements */}
            {hasOther && (
                <div className="bg-white p-6 rounded-xl border">
                    <div className="flex items-center gap-3 mb-4">
                        <FileText className="text-orange-600" size={24} />
                        <h2 className="text-xl font-bold">Additional Requirements</h2>
                    </div>
                    <ul className="space-y-3">
                        {university.otherRequirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                                <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                                <span className="text-gray-700">{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Application Deadlines */}
            {hasDeadlines && (
                <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-xl">
                    <div className="flex items-center gap-3 mb-4">
                        <Calendar size={24} />
                        <h2 className="text-xl font-bold">Application Deadlines</h2>
                    </div>
                    <div className="grid gap-3">
                        {university.applicationDeadlines.map((deadline, idx) => (
                            <div
                                key={idx}
                                className="bg-white bg-opacity-20 p-4 rounded-lg backdrop-blur-sm"
                            >
                                <p className="text-2xl text-black font-bold">
                                    {deadline}
                                </p>

                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-red-100 mt-4">
                        ⚠️ Application deadlines may vary by program. Check specific program
                        pages for exact dates.
                    </p>
                </div>
            )}

            {/* Helpful Tips */}
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl">
                <h3 className="font-bold text-blue-900 mb-3">📝 Application Tips</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                    <li>• Start your application well in advance of the deadline</li>
                    <li>
                        • Prepare all required documents (transcripts, test scores, letters of
                        recommendation)
                    </li>
                    <li>• Review language requirements carefully and plan test dates</li>
                    <li>
                        • Each program may have specific requirements - check individual program
                        pages
                    </li>
                    <li>
                        • Contact the admissions office if you have questions about requirements
                    </li>
                </ul>
            </div>
        </div>
    );
}