import React from 'react';
import { Upload, Zap, Download, ArrowRight } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: Upload,
      title: 'Upload Your Resume',
      description: 'Simply upload your resume in PDF, Word, or text format. Our system supports all major file types.',
      color: 'bg-blue-500'
    },
    {
      icon: Zap,
      title: 'AI Analysis',
      description: 'Our advanced AI analyzes your resume against ATS requirements and industry best practices in seconds.',
      color: 'bg-yellow-500'
    },
    {
      icon: Download,
      title: 'Get Actionable Feedback',
      description: 'Receive detailed recommendations, score breakdowns, and specific suggestions to improve your resume.',
      color: 'bg-green-500'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            How it works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get professional resume feedback in three simple steps. 
            No signup required for your first analysis.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <div className="flex justify-between items-center">
              <div className="w-1/3"></div>
              <ArrowRight className="h-8 w-8 text-gray-300" />
              <div className="w-1/3"></div>
              <ArrowRight className="h-8 w-8 text-gray-300" />
              <div className="w-1/3"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-white border-2 border-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold text-gray-700">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to optimize your resume?
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join over 2 million professionals who have improved their resumes with our AI-powered platform. 
              Get started with a free analysis today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                Analyze My Resume Free
              </button>
              <button className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                View Sample Report
              </button>
            </div>
            
            <div className="mt-6 text-sm text-gray-500">
              No signup required • Results in 30 seconds • 100% confidential
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;