import React, { useState, useCallback } from 'react';
import { Upload, FileText, Zap, Download, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

const ResumeScanner: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const analyzeResume = async () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setAnalysis({
      overallScore: 78,
      scores: {
        content: 85,
        ats: 72,
        keywords: 68,
        format: 90
      },
      strengths: [
        'Strong action verbs throughout',
        'Good use of quantified achievements',
        'Clean, professional formatting',
        'Appropriate length (1 page)'
      ],
      improvements: [
        'Add more industry-specific keywords',
        'Include a professional summary',
        'Optimize for ATS compatibility',
        'Add more technical skills'
      ],
      keywords: {
        found: ['JavaScript', 'React', 'Node.js', 'Python'],
        missing: ['TypeScript', 'AWS', 'Docker', 'Kubernetes']
      }
    });
    
    setIsAnalyzing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Resume Scanner
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get instant feedback on your resume with our AI-powered analysis. 
            Upload your resume and receive actionable insights in seconds.
          </p>
        </div>

        {!analysis ? (
          <div className="space-y-8">
            {/* Upload Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Upload your resume
                </h3>
                <p className="text-gray-600 mb-6">
                  Drag and drop your resume here, or click to browse
                </p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                  id="resume-upload"
                />
                <label
                  htmlFor="resume-upload"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium cursor-pointer transition-colors inline-block"
                >
                  Choose File
                </label>
                <div className="mt-4 text-sm text-gray-500">
                  Supports PDF, Word, and text files up to 10MB
                </div>
              </div>

              {file && (
    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <FileText className="h-5 w-5 text-blue-600" />
        <div>
          <div className="font-medium text-gray-900">{file.name}</div>
          <div className="text-sm text-gray-600">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </div>
        </div>
      </div>
    </div>

    {/* Job Description Input */}
    <div>
      <label htmlFor="job-description" className="block text-sm font-medium text-gray-700 mb-1">
        Job Description (optional)
      </label>
      <textarea
        id="job-description"
        name="jobDescription"
        rows={4}
        placeholder="Paste the job description here..."
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <button
      onClick={analyzeResume}
      disabled={isAnalyzing}
      className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
    >
      {isAnalyzing ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          <span>Analyzing...</span>
        </>
      ) : (
        <>
          <Zap className="h-4 w-4" />
          <span>Analyze Resume</span>
        </>
      )}
    </button>
  </div>
)}

            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Zap,
                  title: 'Instant Analysis',
                  description: 'Get comprehensive feedback in under 30 seconds'
                },
                {
                  icon: TrendingUp,
                  title: 'ATS Optimization',
                  description: 'Ensure your resume passes applicant tracking systems'
                },
                {
                  icon: CheckCircle,
                  title: 'Actionable Insights',
                  description: 'Receive specific suggestions to improve your resume'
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
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Resume Analysis Complete</h2>
              <div className="flex items-center justify-center mb-6">
                <div className={`w-32 h-32 rounded-full border-8 flex items-center justify-center ${
                  analysis.overallScore >= 80 ? 'border-green-500' : 
                  analysis.overallScore >= 60 ? 'border-yellow-500' : 'border-red-500'
                }`}>
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                      {analysis.overallScore}%
                    </div>
                    <div className="text-sm text-gray-500">Overall Score</div>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                Your resume has room for improvement. Follow our recommendations below to increase your score.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Download Detailed Report
              </button>
            </div>

            {/* Score Breakdown */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Score Breakdown</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(analysis.scores).map(([category, score]) => (
                  <div key={category} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900 capitalize">{category}</span>
                      <span className={`font-bold ${getScoreColor(score as number)}`}>
                        {score as number}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-500 ${getScoreBackground(score as number)}`}
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths and Improvements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Strengths */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-2 mb-6">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <h3 className="text-xl font-bold text-gray-900">Strengths</h3>
                </div>
                <ul className="space-y-3">
                  {analysis.strengths.map((strength: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-green-100 rounded-full p-1 mt-0.5">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                      <span className="text-gray-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Improvements */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-2 mb-6">
                  <AlertCircle className="h-6 w-6 text-yellow-500" />
                  <h3 className="text-xl font-bold text-gray-900">Improvements</h3>
                </div>
                <ul className="space-y-3">
                  {analysis.improvements.map((improvement: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-yellow-100 rounded-full p-1 mt-0.5">
                        <AlertCircle className="h-3 w-3 text-yellow-600" />
                      </div>
                      <span className="text-gray-700">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Keywords Analysis */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Keyword Analysis</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-green-700 mb-3">Found Keywords</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keywords.found.map((keyword: string, index: number) => (
                      <span
                        key={index}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-3">Missing Keywords</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keywords.missing.map((keyword: string, index: number) => (
                      <span
                        key={index}
                        className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setFile(null);
                  setAnalysis(null);
                }}
                className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Analyze Another Resume
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Download Full Report</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeScanner;