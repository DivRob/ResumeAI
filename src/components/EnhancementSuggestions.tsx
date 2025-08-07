import React from 'react';
import { Lightbulb, CheckCircle } from 'lucide-react';
import { EnhancementSuggestions as SuggestionsType } from '../types';

interface EnhancementSuggestionsProps {
  suggestions: SuggestionsType;
}

const EnhancementSuggestions: React.FC<EnhancementSuggestionsProps> = ({ suggestions }) => {
  const allSuggestions = [
    ...(suggestions.keywordSuggestions || []),
    ...(suggestions.improvementAreas || [])
  ];

  if (allSuggestions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 px-6 py-4">
          <div className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-white" />
            <h3 className="text-lg font-semibold text-white">Enhancement Suggestions</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-center text-gray-500">
            <CheckCircle className="h-8 w-8 text-green-500 mr-2" />
            <span>Your resume looks great! No suggestions at this time.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 px-6 py-4">
        <div className="flex items-center space-x-2">
          <Lightbulb className="h-5 w-5 text-white" />
          <h3 className="text-lg font-semibold text-white">Enhancement Suggestions</h3>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {allSuggestions.slice(0, 5).map((suggestion, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="bg-amber-100 rounded-full p-1">
                <Lightbulb className="h-4 w-4 text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-700">{suggestion}</p>
              </div>
            </div>
          ))}
        </div>

        {allSuggestions.length > 5 && (
          <div className="mt-4 text-center">
            <span className="text-sm text-gray-500">
              +{allSuggestions.length - 5} more suggestions available
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancementSuggestions;