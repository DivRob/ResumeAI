import React from 'react';
import { Download, FileText, File } from 'lucide-react';
import { ResumeData } from '../types';

interface ExportOptionsProps {
  resumeData: ResumeData;
  enabled: boolean;
}

const ExportOptions: React.FC<ExportOptionsProps> = ({ resumeData, enabled }) => {
  const exportToPDF = () => {
    if (!enabled) return;
    // Mock PDF export
    alert('PDF export would be implemented with a library like jsPDF or Puppeteer');
  };

  const exportToWord = () => {
    if (!enabled) return;
    // Mock Word export
    alert('Word export would be implemented with a library like docx');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
        <div className="flex items-center space-x-2">
          <Download className="h-5 w-5 text-white" />
          <h3 className="text-lg font-semibold text-white">Export Resume</h3>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {!enabled && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-yellow-700">
              Achieve an ATS score of 60% or higher to unlock export options
            </p>
          </div>
        )}

        <button
          onClick={exportToPDF}
          disabled={!enabled}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
            enabled
              ? 'bg-red-100 text-red-700 hover:bg-red-200'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          <FileText className="h-5 w-5" />
          <span>Export as PDF</span>
        </button>

        <button
          onClick={exportToWord}
          disabled={!enabled}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
            enabled
              ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          <File className="h-5 w-5" />
          <span>Export as Word</span>
        </button>

        <div className="text-xs text-gray-500 text-center pt-2">
          Exported resumes maintain ATS-friendly formatting
        </div>
      </div>
    </div>
  );
};

export default ExportOptions;