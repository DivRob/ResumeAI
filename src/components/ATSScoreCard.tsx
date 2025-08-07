import React from 'react';
import { Target, TrendingUp, AlertTriangle } from 'lucide-react';

interface ATSScoreCardProps {
  score: number;
  isAnalyzing: boolean;
}

const ATSScoreCard: React.FC<ATSScoreCardProps> = ({ score, isAnalyzing }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
        <div className="flex items-center space-x-2">
          <Target className="h-5 w-5 text-white" />
          <h3 className="text-lg font-semibold text-white">ATS Score</h3>
        </div>
      </div>

      <div className="p-6">
        {isAnalyzing ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <span className="ml-3 text-gray-600">Analyzing resume...</span>
          </div>
        ) : (
          <div className="text-center">
            <div className={`mx-auto w-32 h-32 rounded-full border-8 flex items-center justify-center ${
              score >= 80 ? 'border-green-500' : score >= 60 ? 'border-yellow-500' : 'border-red-500'
            }`}>
              <div className="text-center">
                <div className={`text-3xl font-bold ${getScoreColor(score)}`}>
                  {score}%
                </div>
                <div className="text-xs text-gray-500">ATS Score</div>
              </div>
            </div>
            
            <div className={`mt-4 px-4 py-2 rounded-full text-sm font-medium ${getScoreBackground(score)} ${getScoreColor(score)}`}>
              {getScoreLabel(score)}
            </div>

            <div className="mt-4 space-y-2 text-sm">
              {score >= 80 && (
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>Your resume is ATS-optimized!</span>
                </div>
              )}
              {score < 60 && (
                <div className="flex items-center justify-center space-x-2 text-red-600">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Resume needs optimization</span>
                </div>
              )}
            </div>

            <div className="mt-4 text-xs text-gray-500">
              Score based on keyword matching, formatting, and ATS compatibility
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ATSScoreCard;