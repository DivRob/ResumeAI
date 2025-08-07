import React from 'react';
import { TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

interface SkillGapAnalysisProps {
  skillGaps: string[];
  matchedSkills: string[];
  keywords: string[];
}

const SkillGapAnalysis: React.FC<SkillGapAnalysisProps> = ({ 
  skillGaps, 
  matchedSkills, 
  keywords 
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-4">
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-white" />
          <h3 className="text-lg font-semibold text-white">Skill Analysis</h3>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Matched Skills */}
        {matchedSkills.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <h4 className="font-semibold text-gray-900">Matched Skills</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {matchedSkills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Skill Gaps */}
        {skillGaps.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <h4 className="font-semibold text-gray-900">Missing Skills</h4>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {skillGaps.slice(0, 8).map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-700">
                Consider adding these skills to your resume if you have experience with them.
              </p>
            </div>
          </div>
        )}

        {/* Important Keywords */}
        {keywords.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Key Job Requirements</h4>
            <div className="flex flex-wrap gap-2">
              {keywords.slice(0, 10).map((keyword, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Match Percentage */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Skill Match Rate</span>
            <span className="text-sm text-gray-900">
              {matchedSkills.length}/{matchedSkills.length + skillGaps.length} skills
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((matchedSkills.length / (matchedSkills.length + skillGaps.length)) * 100) || 0}%`
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;