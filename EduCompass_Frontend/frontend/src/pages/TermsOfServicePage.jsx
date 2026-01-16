import React from 'react';
import { FileText } from 'lucide-react';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function TermsOfServicePage() {
  const sections = [
    {
      title: "Acceptance of Terms",
      content: [
        {
          text: "By accessing and using EduCompass, you accept and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our platform. We reserve the right to modify these terms at any time, and your continued use of the platform constitutes acceptance of any changes."
        }
      ]
    },
    {
      title: "Description of Service",
      content: [
        {
          subtitle: "Platform Overview",
          text: "EduCompass provides a comprehensive platform for students to search for universities, explore academic programs, discover scholarship opportunities, and manage their educational applications. We aggregate information from various sources to help you make informed decisions about your educational journey."
        },
        {
          subtitle: "Service Limitations",
          text: "While we strive to provide accurate and up-to-date information, EduCompass acts as an informational resource and does not guarantee admission to any institution or award of any scholarship. Final decisions regarding admissions and scholarships are made by the respective universities and organizations."
        }
      ]
    },
    {
      title: "User Accounts",
      content: [
        {
          subtitle: "Account Creation",
          text: "To access certain features of EduCompass, you must create an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete."
        },
        {
          subtitle: "Account Security",
          text: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account or any other breach of security."
        },
        {
          subtitle: "Account Termination",
          text: "We reserve the right to suspend or terminate your account at any time if we believe you have violated these Terms of Service or engaged in fraudulent, abusive, or illegal activity."
        }
      ]
    },
    {
      title: "User Conduct",
      content: [
        {
          subtitle: "Prohibited Activities",
          text: "You agree not to: (a) use the platform for any unlawful purpose; (b) attempt to gain unauthorized access to any part of the platform; (c) interfere with or disrupt the platform's operation; (d) upload or transmit viruses or malicious code; (e) impersonate any person or entity; (f) harvest or collect information about other users; (g) use automated systems to access the platform without permission."
        },
        {
          subtitle: "Content Guidelines",
          text: "Any content you submit to EduCompass, including reviews, comments, or profile information, must be accurate, respectful, and comply with applicable laws. You retain ownership of your content but grant us a license to use, display, and distribute it on our platform."
        }
      ]
    },
    {
      title: "Intellectual Property",
      content: [
        {
          subtitle: "Platform Content",
          text: "All content on EduCompass, including text, graphics, logos, images, software, and compilation of data, is the property of EduCompass or its content suppliers and is protected by intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our express written permission."
        },
        {
          subtitle: "Trademarks",
          text: "EduCompass and associated logos are trademarks of EduCompass. You may not use these trademarks without our prior written consent."
        }
      ]
    },
    {
      title: "Information Accuracy",
      content: [
        {
          subtitle: "Data Sources",
          text: "We collect information from universities, official websites, and other reliable sources. However, information such as tuition fees, admission requirements, and scholarship details may change. We encourage you to verify all information directly with the respective institutions."
        },
        {
          subtitle: "No Guarantee",
          text: "EduCompass does not guarantee the accuracy, completeness, or timeliness of any information on the platform. We are not responsible for any decisions made based on information found on our platform."
        }
      ]
    },
    {
      title: "Third-Party Links",
      content: [
        {
          subtitle: "External Websites",
          text: "Our platform may contain links to third-party websites, including university websites and application portals. These links are provided for your convenience, but we do not endorse or assume responsibility for the content, privacy policies, or practices of any third-party sites."
        }
      ]
    },
    {
      title: "Disclaimer of Warranties",
      content: [
        {
          subtitle: "As-Is Service",
          text: "EduCompass is provided on an 'as is' and 'as available' basis without warranties of any kind, either express or implied. We do not warrant that the platform will be uninterrupted, error-free, or free of viruses or other harmful components."
        }
      ]
    },
    {
      title: "Limitation of Liability",
      content: [
        {
          subtitle: "Liability Limits",
          text: "To the fullest extent permitted by law, EduCompass and its affiliates, officers, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or other intangible losses resulting from your use of or inability to use the platform."
        },
        {
          subtitle: "Maximum Liability",
          text: "In no event shall our total liability to you for all damages exceed the amount you paid to us, if any, for accessing the platform in the six months prior to the claim."
        }
      ]
    },
    {
      title: "Indemnification",
      content: [
        {
          subtitle: "User Indemnification",
          text: "You agree to indemnify, defend, and hold harmless EduCompass and its affiliates from any claims, liabilities, damages, losses, and expenses, including reasonable attorney's fees, arising out of or in any way connected with your access to or use of the platform, your violation of these Terms of Service, or your violation of any rights of another party."
        }
      ]
    },
    {
      title: "Privacy",
      content: [
        {
          subtitle: "Privacy Policy",
          text: "Your use of EduCompass is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information. Please review our Privacy Policy to understand our practices."
        }
      ]
    },
    {
      title: "Dispute Resolution",
      content: [
        {
          subtitle: "Governing Law",
          text: "These Terms of Service shall be governed by and construed in accordance with the laws of Nepal, without regard to its conflict of law provisions."
        },
        {
          subtitle: "Arbitration",
          text: "Any dispute arising from these terms or your use of the platform shall be resolved through binding arbitration in accordance with the applicable arbitration rules, rather than in court, except that you may assert claims in small claims court if your claims qualify."
        }
      ]
    },
    {
      title: "Modifications to Service",
      content: [
        {
          subtitle: "Service Changes",
          text: "We reserve the right to modify, suspend, or discontinue any part of the platform at any time without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuation of the platform."
        }
      ]
    },
    {
      title: "Severability",
      content: [
        {
          subtitle: "Invalid Provisions",
          text: "If any provision of these Terms of Service is found to be unlawful, void, or unenforceable, that provision shall be deemed severable and shall not affect the validity and enforceability of the remaining provisions."
        }
      ]
    },
    {
      title: "Contact Information",
      content: [
        {
          subtitle: "Questions",
          text: "If you have any questions about these Terms of Service, please contact us at help@educompass.com.np or call 01-4282299 during business hours (Monday to Friday, 9:00 AM - 5:00 PM)."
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
              <FileText size={32} style={{ color: GOLD }} />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Terms of Service</h1>
              <p className="text-blue-100 mt-2">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
          <p className="text-gray-700 leading-relaxed">
            Welcome to EduCompass. These Terms of Service govern your use of our platform and services. 
            Please read these terms carefully before using EduCompass. By accessing or using our platform, 
            you agree to be bound by these terms and all applicable laws and regulations.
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
                  {item.subtitle && (
                    <h3 className="text-lg font-semibold mb-2" style={{ color: NAVY }}>
                      {item.subtitle}
                    </h3>
                  )}
                  <p className="text-gray-700 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Acknowledgment */}
        <div className="mt-12 p-6 rounded-lg" style={{ backgroundColor: NAVY }}>
          <p className="text-white text-center">
            By using EduCompass, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use our platform.
          </p>
        </div>
      </div>
    </div>
  );
}