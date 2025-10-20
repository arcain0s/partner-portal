import React from 'react';
import { HelpCircle, MessageCircle, Mail, Phone } from 'lucide-react';

const Support: React.FC = () => {
  const tickets = [
    { id: 'TKT-1234', subject: 'Integration API Issue', status: 'Open', priority: 'High', date: '2025-10-18' },
    { id: 'TKT-1233', subject: 'Billing Question', status: 'In Progress', priority: 'Medium', date: '2025-10-17' },
    { id: 'TKT-1232', subject: 'Feature Request', status: 'Resolved', priority: 'Low', date: '2025-10-15' },
  ];

  const faqs = [
    { q: 'How do I integrate the API?', a: 'Check our API documentation in the Resources section.' },
    { q: 'What are the commission rates?', a: 'Commission rates vary by plan and are detailed in your contract.' },
    { q: 'How do I add team members?', a: 'Go to Organizations and click "Add Member".' },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Support</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Get help and manage support tickets
        </p>
      </div>

      {/* Contact options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <MessageCircle className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Live Chat
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Chat with our support team
          </p>
          <button className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">
            Start Chat →
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <Mail className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Email Support
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            partners@example.com
          </p>
          <button className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">
            Send Email →
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <Phone className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Phone Support
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            1-800-PARTNER
          </p>
          <button className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">
            Call Now →
          </button>
        </div>
      </div>

      {/* Support tickets */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Your Support Tickets
          </h3>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm">
            New Ticket
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                  Ticket ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {ticket.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {ticket.subject}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        ticket.status === 'Resolved'
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                          : ticket.status === 'In Progress'
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                          : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        ticket.priority === 'High'
                          ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                          : ticket.priority === 'Medium'
                          ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {new Date(ticket.date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                {faq.q}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 ml-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Support;
