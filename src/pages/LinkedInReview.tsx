import React, { useState } from 'react';
import { Linkedin, User, Briefcase, GraduationCap, Award, MessageSquare } from 'lucide-react';

const LinkedInReview: React.FC = () => {
  const [profileUrl, setProfileUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const analyzeProfile = async () => {
    if (!profileUrl) return;
    
    setIsAnalyzing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setAnalysis({
      overallScore: 72,
      sections: {
        headline: { score: 85, feedback: 'Strong headline with keywords' },
        summary: { score: 60, feedback: 'Could be more compelling and detailed' },
        experience: { score: 78, feedback: 'Good detail, add more achievements' },
        skills: { score: 65, feedback: 'Add more relevant skills and endorsements' },
        recommendations: { score: 45, feedback: 'Need more recommendations' }
      },
      improvements: [
        'Add a professional headshot',
        'Write a more compelling summary',
        'Get more recommendations from colleagues',
        'Add relevant skills and get endorsements',
        'Post more industry-relevant content'
      ]
    });
    
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Linkedin className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            LinkedIn Profile Review
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Optimize your LinkedIn profile to attract recruiters and build your professional network. 
            Get personalized recommendations to improve your visibility.
          </p>
        </div>

        {!analysis ? (
          <div className="space-y-8">
            {/* Input Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Enter your LinkedIn profile URL
              </h3>
              <div className="space-y-4">
                <input
                  type="url"
                  value={profileUrl}
                  onChange={(e) => setProfileUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/your-profile"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={analyzeProfile}
                  disabled={!profileUrl || isAnalyzing}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Analyzing Profile...</span>
                    </>
                  ) : (
                    <>
                      <Linkedin className="h-4 w-4" />
                      <span>Analyze My Profile</span>
                    </>
                  )}
                </button>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                We'll analyze your public profile information to provide optimization suggestions.
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: User,
                  title: 'Profile Optimization',
                  description: 'Improve your headline, summary, and overall profile strength'
                },
                {
                  icon: Briefcase,
                  title: 'Experience Review',
                  description: 'Enhance your work experience descriptions and achievements'
                },
                {
                  icon: Award,
                  title: 'Skills Analysis',
                  description: 'Identify missing skills and optimization opportunities'
                }
              ].map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Analysis Results */
          <div className="space-y-8">
            {/* Overall Score */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Analysis Complete</h2>
              <div className="flex items-center justify-center mb-6">
                <div className={`w-32 h-32 rounded-full border-8 flex items-center justify-center ${
                  analysis.overallScore >= 80 ? 'border-green-500' : 
                  analysis.overallScore >= 60 ? 'border-yellow-500' : 'border-red-500'
                }`}>
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${
                      analysis.overallScore >= 80 ? 'text-green-600' : 
                      analysis.overallScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {analysis.overallScore}%
                    </div>
                    <div className="text-sm text-gray-500">Profile Score</div>
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
                Your LinkedIn profile has good potential. Follow our recommendations to maximize your visibility.
              </p>
            </div>

            {/* Section Breakdown */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Section Analysis</h3>
              <div className="space-y-6">
                {Object.entries(analysis.sections).map(([section, data]: [string, any]) => (
                  <div key={section} className="border-b border-gray-100 pb-6 last:border-b-0">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-gray-900 capitalize flex items-center space-x-2">
                        {section === 'headline' && <User className="h-4 w-4" />}
                        {section === 'summary' && <MessageSquare className="h-4 w-4" />}
                        {section === 'experience' && <Briefcase className="h-4 w-4" />}
                        {section === 'skills' && <Award className="h-4 w-4" />}
                        {section === 'recommendations' && <GraduationCap className="h-4 w-4" />}
                        <span>{section}</span>
                      </h4>
                      <span className={`font-bold ${
                        data.score >= 80 ? 'text-green-600' : 
                        data.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {data.score}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          data.score >= 80 ? 'bg-green-500' : 
                          data.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${data.score}%` }}
                      ></div>
                    </div>
                    <p className="text-gray-600 text-sm">{data.feedback}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Improvements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Recommended Improvements</h3>
              <ul className="space-y-4">
                {analysis.improvements.map((improvement: string, index: number) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="bg-blue-100 rounded-full p-1 mt-1">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <span className="text-gray-700">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setProfileUrl('');
                  setAnalysis(null);
                }}
                className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Analyze Another Profile
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Get Detailed Report
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkedInReview;