export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "Information We Collect",
      content: "We collect information you provide directly, such as your name, email address, phone number, and property preferences when you fill out inquiry forms, contact forms, or register on our platform. We also collect usage data including pages visited, search queries, and device information.",
    },
    {
      title: "How We Use Your Information",
      content: "Your information is used to respond to property inquiries, provide personalized property recommendations, send relevant updates about properties you've shown interest in, improve our platform, and comply with legal obligations. We never sell your personal data to third parties.",
    },
    {
      title: "Data Sharing",
      content: "We may share your information with verified builders and developers only when you specifically inquire about their projects. We may also share data with legal and government authorities when required by law.",
    },
    {
      title: "Cookies & Tracking",
      content: "We use cookies and similar technologies to enhance user experience, remember your preferences, and analyze traffic. You can control cookie settings through your browser settings.",
    },
    {
      title: "Data Security",
      content: "We implement industry-standard security measures including encryption, secure servers, and access controls to protect your personal information. However, no method of internet transmission is 100% secure.",
    },
    {
      title: "Your Rights",
      content: "You have the right to access, correct, or delete your personal data. You may also opt out of marketing communications at any time. To exercise these rights, contact us at privacy@propindia.com.",
    },
    {
      title: "Contact Us",
      content: "For any privacy-related questions or concerns, reach us at: privacy@propindia.com | PropIndia, Sector 62, Noida, UP 201309, India.",
    },
  ]

  return (
    <main className="pt-[104px] min-h-screen bg-gray-50">
      <section className="bg-gray-900 py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-white">
          <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-gray-400">Last updated: January 1, 2025</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <p className="text-gray-600 leading-relaxed">
          PropIndia ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you use our website and services.
        </p>

        {sections.map((s) => (
          <div key={s.title} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h2>
            <p className="text-gray-600 leading-relaxed text-sm">{s.content}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
