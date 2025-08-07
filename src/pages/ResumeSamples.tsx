import React, { useState } from 'react';
import { Download, Eye, Star, Filter } from 'lucide-react';

interface ResumeSample {
  id: string;
  title: string;
  industry: string;
  level: string;
  rating: number;
  downloads: number;
  preview: string;
  tags: string[];
}

const ResumeSamples: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const samples: ResumeSample[] = [
    {
      id: '1',
      title: 'Software Engineer Resume',
      industry: 'Technology',
      level: 'Senior',
      rating: 4.9,
      downloads: 15420,
      preview: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      tags: ['ATS-Optimized', 'Tech', 'Senior Level']
    },
    {
      id: '2',
      title: 'Marketing Manager Resume',
      industry: 'Marketing',
      level: 'Mid-Level',
      rating: 4.8,
      downloads: 12350,
      preview: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      tags: ['Creative', 'Marketing', 'Mid-Level']
    },
    {
      id: '3',
      title: 'Data Scientist Resume',
      industry: 'Technology',
      level: 'Senior',
      rating: 4.9,
      downloads: 18750,
      preview: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      tags: ['Data Science', 'Analytics', 'Senior Level']
    },
    {
      id: '4',
      title: 'Entry Level Business Analyst',
      industry: 'Business',
      level: 'Entry Level',
      rating: 4.7,
      downloads: 9840,
      preview: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      tags: ['Entry Level', 'Business', 'Fresh Graduate']
    },
    {
      id: '5',
      title: 'UX Designer Resume',
      industry: 'Design',
      level: 'Mid-Level',
      rating: 4.8,
      downloads: 11200,
      preview: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      tags: ['Design', 'UX/UI', 'Creative']
    },
    {
      id: '6',
      title: 'Financial Analyst Resume',
      industry: 'Finance',
      level: 'Mid-Level',
      rating: 4.6,
      downloads: 8930,
      preview: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      tags: ['Finance', 'Analytics', 'Mid-Level']
    }
  ];

  const industries = ['all', 'Technology', 'Marketing', 'Business', 'Design', 'Finance'];
  const levels = ['all', 'Entry Level', 'Mid-Level', 'Senior'];

  const filteredSamples = samples.filter(sample => {
    const industryMatch = selectedIndustry === 'all' || sample.industry === selectedIndustry;
    const levelMatch = selectedLevel === 'all' || sample.level === selectedLevel;
    return industryMatch && levelMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Resume Samples & Templates
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our collection of professionally designed, ATS-optimized resume templates. 
            Download and customize them for your industry and experience level.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Filter className="h-5 w-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filter Templates</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {industries.map(industry => (
                  <option key={industry} value={industry}>
                    {industry === 'all' ? 'All Industries' : industry}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All Levels' : level}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredSamples.length} of {samples.length} templates
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSamples.map((sample) => (
            <div key={sample.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
              {/* Preview Image */}
              <div className="relative h-64 bg-gray-100">
                <img
                  src={sample.preview}
                  alt={sample.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm font-medium">{sample.rating}</span>
                    </div>
                    <div className="text-white text-sm">
                      {sample.downloads.toLocaleString()} downloads
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{sample.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <span>{sample.industry}</span>
                  <span>•</span>
                  <span>{sample.level}</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {sample.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                  <button className="border border-gray-300 hover:border-gray-400 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center">
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSamples.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more results</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Need a custom resume review?
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Get personalized feedback on your resume with our AI-powered analysis tool. 
            Identify areas for improvement and optimize for ATS systems.
          </p>
          <button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
            Analyze My Resume
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeSamples;