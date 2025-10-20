import React from 'react';
import { BookOpen, FileText, Video, Code, Download, ExternalLink } from 'lucide-react';

const Resources: React.FC = () => {
  const resources = [
    { icon: FileText, title: 'API Documentation', desc: 'Complete API reference and guides', type: 'Documentation' },
    { icon: Video, title: 'Video Tutorials', desc: 'Step-by-step video guides', type: 'Video' },
    { icon: Code, title: 'Code Examples', desc: 'Sample code and templates', type: 'Code' },
    { icon: BookOpen, title: 'Best Practices', desc: 'Partner program guidelines', type: 'Guide' },
  ];

  const downloads = [
    { name: 'Partner Onboarding Guide.pdf', size: '2.4 MB', date: '2024-01-15' },
    { name: 'Integration Checklist.pdf', size: '1.1 MB', date: '2024-01-10' },
    { name: 'Marketing Assets.zip', size: '15.8 MB', date: '2024-01-05' },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Resources</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Documentation, guides, and helpful materials
        </p>
      </div>

      {/* Resource categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resources.map((resource, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg inline-block mb-4 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-900/50 transition-colors">
              <resource.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {resource.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{resource.desc}</p>
            <span className="inline-flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium">
              View {resource.type}
              <ExternalLink className="w-4 h-4 ml-1" />
            </span>
          </div>
        ))}
      </div>

      {/* Downloads */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Downloads
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {downloads.map((download, i) => (
            <div
              key={i}
              className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded">
                  <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {download.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {download.size} • {new Date(download.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;
