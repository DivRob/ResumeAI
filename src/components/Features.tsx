import React from 'react';
import { 
  Zap, 
  Target, 
  BarChart3, 
  FileText, 
  Users, 
  Shield,
  CheckCircle,
  TrendingUp
} from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Instant Analysis',
      description: 'Get comprehensive feedback on your resume in under 30 seconds with our advanced AI engine.',
      color: 'bg-yellow-500'
    },
    {
      icon: Target,
      title: 'ATS Optimization',
      description: 'Ensure your resume passes Applicant Tracking Systems with our ATS-friendly recommendations.',
      color: 'bg-blue-500'
    },
    {
      icon: BarChart3,
      title: 'Detailed Scoring',
      description: 'Receive a comprehensive score breakdown across multiple categories with actionable insights.',
      color: 'bg-green-500'
    },
    {
      icon: FileText,
      title: 'Content Enhancement',
      description: 'Get specific suggestions to improve your bullet points, keywords, and overall content.',
      color: 'bg-purple-500'
    },
    {
      icon: Users,
      title: 'Industry Insights',
      description: 'Leverage data from millions of successful resumes in your industry and role.',
      color: 'bg-indigo-500'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your resume data is encrypted and never shared. Complete privacy guaranteed.',
      color: 'bg-red-500'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Everything you need to optimize your resume
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI-powered platform provides comprehensive analysis and actionable feedback 
            to help you create a resume that gets noticed by recruiters and ATS systems.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border border-gray-100 hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-white">2M+</div>
              <div className="text-blue-100">Resumes analyzed</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-white">67%</div>
              <div className="text-blue-100">Average score improvement</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-white">4.9/5</div>
              <div className="text-blue-100">User satisfaction rating</div>
            </div>
          </div>
        </div>

        {/* Benefits List */}
        <div className="mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                Why professionals choose ResumeAI
              </h3>
              
              <div className="space-y-6">
                {[
                  {
                    title: 'Proven Results',
                    description: 'Users see an average 67% increase in interview callbacks after optimization.'
                  },
                  {
                    title: 'Expert-Backed',
                    description: 'Our algorithms are trained on data from top recruiters and hiring managers.'
                  },
                  {
                    title: 'Always Updated',
                    description: 'Stay current with the latest ATS systems and hiring trends.'
                  },
                  {
                    title: 'Industry Specific',
                    description: 'Get tailored advice for your specific industry and role level.'
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-green-100 rounded-full p-1 mt-1">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-gray-900">Resume Score Breakdown</h4>
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                  
                  {[
                    { category: 'Content Quality', score: 92, color: 'bg-green-500' },
                    { category: 'ATS Compatibility', score: 87, color: 'bg-blue-500' },
                    { category: 'Keyword Optimization', score: 78, color: 'bg-yellow-500' },
                    { category: 'Format & Design', score: 95, color: 'bg-purple-500' }
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">{item.category}</span>
                        <span className="font-medium">{item.score}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`${item.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${item.score}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;