// src/pages/HelpCenter.jsx
import React from "react";

const HelpCenter = () => {
  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">Help & Documentation</h1>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">Getting Started</h2>
        <p className="text-gray-700">
          Welcome to our CRM system. Here you can manage leads, calls, feedback, and analytics efficiently.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">User Guide</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Login and navigate to your dashboard.</li>
          <li>Manage leads and track call statuses.</li>
          <li>Submit and review customer feedback.</li>
          <li>Access analytics to monitor performance and trends.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">Admin Guide</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Add, update, or delete users.</li>
          <li>Configure AI scripts and call settings.</li>
          <li>Monitor agent performance and sentiment analytics.</li>
          <li>Integrate with telephony servers for automated calls.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">Support</h2>
        <p className="text-gray-700">
          For any issues or assistance, contact our support team at{" "}
          <a href="mailto:support@crm.com" className="text-blue-700 underline">
            support@crm.com
          </a>
          .
        </p>
      </section>
    </div>
  );
};

export default HelpCenter;
