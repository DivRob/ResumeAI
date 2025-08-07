import React from 'react';
import { Briefcase } from 'lucide-react';
import { JobDescription } from '../types';

interface JobDescriptionInputProps {
  jobDescription: JobDescription;
  setJobDescription: (jd: JobDescription) => void;
}

const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({ 
  jobDescription, 
  setJobDescription 
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-6 py-4">
        <div className="flex items-center space-x-2">
          <Briefcase className="h-5 w-5 text-white" />
          <h2 className="text-lg font-semibold text-white">Target Job Description</h2>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
            <input
              type="text"
              value={jobDescription.title}
              onChange={(e) => setJobDescription({
                ...jobDescription,
                title: e.target.value
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="e.g., Software Engineer"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
            <input
              type="text"
              value={jobDescription.company}
              onChange={(e) => setJobDescription({
                ...jobDescription,
                company: e.target.value
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="e.g., Tech Company Inc."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Job Description
            <span className="text-xs text-gray-500 ml-2">(Paste the full job posting here)</span>
          </label>
          <textarea
            value={jobDescription.description}
            onChange={(e) => setJobDescription({
              ...jobDescription,
              description: e.target.value
            })}
            rows={12}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            placeholder="Paste the complete job description here. Include requirements, qualifications, responsibilities, and preferred skills..."
          />
        </div>

        {jobDescription.description && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <p className="text-sm text-emerald-700">
              ✓ Job description loaded. AI analysis will begin automatically when you add resume content.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDescriptionInput;