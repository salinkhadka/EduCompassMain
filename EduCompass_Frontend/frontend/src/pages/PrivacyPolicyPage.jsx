import React from 'react';
import { Shield } from 'lucide-react';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "Information We Collect",
      content: [
        {
          subtitle: "Personal Information",
          text: "When you create an account on EduCompass, we collect personal information such as your name, email address, phone number, date of birth, and academic qualifications. This information is necessary to provide you with personalized recommendations and services."
        },
        {
          subtitle: "Academic Information",
          text: "We collect information about your educational background, including test scores, academic achievements, field of study, and study preferences. This helps us match you with suitable universities, courses, and scholarships."
        },
        {
          subtitle: "Usage Data",
          text: "We automatically collect information about how you interact with our platform, including pages visited, searches performed, universities viewed, and features used. This data helps us improve our services and user experience."
        }
      ]
    },
    {
      title: "How We Use Your Information",
      content: [
        {
          subtitle: "Personalization",
          text: "We use your information to provide personalized university, course, and scholarship recommendations based on your profile and preferences."
        },
        {
          subtitle: "Communication",
          text: "We may use your contact information to send you important updates about your applications, deadline reminders, and platform updates. You can opt out of non-essential communications at any time."
        },
        {
          subtitle: "Service Improvement",
          text: "We analyze usage data to understand how users interact with our platform, identify areas for improvement, and develop new features that better serve our users."
        }
      ]
    },
    {
      title: "Data Sharing and Disclosure",
      content: [
        {
          subtitle: "Universities and Institutions",
          text: "With your explicit consent, we may share your profile information with universities or institutions you express interest in or apply to. We never share your information without your permission."
        },
        {
          subtitle: "Service Providers",
          text: "We may share information with trusted third-party service providers who assist us in operating our platform, such as cloud hosting services, analytics providers, and communication tools. These providers are bound by confidentiality agreements."
        },
        {
          subtitle: "Legal Requirements",
          text: "We may disclose your information if required by law, court order, or governmental regulation, or if we believe disclosure is necessary to protect our rights, your safety, or the safety of others."
        }
      ]
    },
    {
      title: "Data Security",
      content: [
        {
          subtitle: "Protection Measures",
          text: "We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. This includes encryption, secure servers, and regular security audits."
        },
        {
          subtitle: "Account Security",
          text: "Your account is protected by a password. We encourage you to use a strong, unique password and never share it with others. You are responsible for maintaining the confidentiality of your account credentials."
        }
      ]
    },
    {
      title: "Your Rights and Choices",
      content: [
        {
          subtitle: "Access and Update",
          text: "You have the right to access, review, and update your personal information at any time through your profile settings."
        },
        {
          subtitle: "Data Deletion",
          text: "You may request deletion of your account and associated data by contacting us at help@educompass.com.np. Please note that some information may be retained for legal or administrative purposes."
        },
        {
          subtitle: "Marketing Communications",
          text: "You can opt out of receiving promotional emails by clicking the unsubscribe link in any marketing email or adjusting your notification preferences in your account settings."
        }
      ]
    },
    {
      title: "Cookies and Tracking",
      content: [
        {
          subtitle: "Use of Cookies",
          text: "We use cookies and similar tracking technologies to enhance your experience on our platform, remember your preferences, and analyze platform usage. You can control cookie settings through your browser."
        },
        {
          subtitle: "Analytics",
          text: "We use analytics tools to understand how users interact with our platform. These tools may collect information about your device, browser, and usage patterns."
        }
      ]
    },
    {
      title: "Children's Privacy",
      content: [
        {
          subtitle: "Age Restrictions",
          text: "EduCompass is intended for users aged 16 and above. We do not knowingly collect personal information from children under 16. If we become aware that we have collected information from a child under 16, we will take steps to delete such information."
        }
      ]
    },
    {
      title: "International Data Transfers",
      content: [
        {
          subtitle: "Cross-Border Transfers",
          text: "Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this privacy policy."
        }
      ]
    },
    {
      title: "Changes to This Privacy Policy",
      content: [
        {
          subtitle: "Policy Updates",
          text: "We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting a notice on our platform or sending you an email. Your continued use of EduCompass after changes are posted constitutes acceptance of the updated policy."
        }
      ]
    },
    {
      title: "Contact Us",
      content: [
        {
          subtitle: "Questions and Concerns",
          text: "If you have questions about this privacy policy or how we handle your personal information, please contact us at help@educompass.com.np or call 01-4282299 during business hours (Mon-Fri, 9:00 AM - 5:00 PM)."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="text-white py-16" style={{ backgroundColor: NAVY }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
              <Shield size={32} style={{ color: GOLD }} />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Privacy Policy</h1>
              <p className="text-blue-100 mt-2">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
          <p className="text-gray-700 leading-relaxed">
            At EduCompass, we are committed to protecting your privacy and ensuring the security of your personal information. 
            This Privacy Policy explains how we collect, use, share, and protect your information when you use our platform. 
            By using EduCompass, you agree to the terms outlined in this policy.
          </p>
        </div>

        {sections.map((section, idx) => (
          <div key={idx} className="mb-8">
            <h2 className="text-2xl font-bold mb-4" style={{ color: NAVY }}>
              {idx + 1}. {section.title}
            </h2>
            <div className="space-y-4">
              {section.content.map((item, itemIdx) => (
                <div key={itemIdx} className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: NAVY }}>
                    {item.subtitle}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Consent Statement */}
        <div className="mt-12 p-6 rounded-lg" style={{ backgroundColor: NAVY }}>
          <p className="text-white text-center">
            By using EduCompass, you acknowledge that you have read and understood this Privacy Policy 
            and agree to the collection, use, and disclosure of your information as described herein.
          </p>
        </div>
      </div>
    </div>
  );
}