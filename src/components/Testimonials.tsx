import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer',
      company: 'Google',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'ResumeAI helped me identify key weaknesses in my resume. After implementing their suggestions, I got 3x more interview calls. Landed my dream job at Google!',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      role: 'Marketing Manager',
      company: 'HubSpot',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'The ATS optimization feature is incredible. My resume went from a 45% to 89% ATS score. The detailed feedback was exactly what I needed.',
      rating: 5
    },
    {
      name: 'Emily Johnson',
      role: 'Data Scientist',
      company: 'Microsoft',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'As a recent graduate, I had no idea how to make my resume stand out. ResumeAI provided actionable insights that helped me land interviews at top tech companies.',
      rating: 5
    },
    {
      name: 'David Park',
      role: 'Product Manager',
      company: 'Airbnb',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'The industry-specific recommendations were spot-on. ResumeAI understood exactly what product management roles require and helped me tailor my experience perfectly.',
      rating: 5
    },
    {
      name: 'Jessica Liu',
      role: 'UX Designer',
      company: 'Adobe',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'I was skeptical about AI resume tools, but ResumeAI exceeded my expectations. The feedback was detailed, relevant, and helped me showcase my design impact better.',
      rating: 5
    },
    {
      name: 'Alex Thompson',
      role: 'Sales Director',
      company: 'Salesforce',
      image: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'The quantification suggestions were game-changing. ResumeAI helped me add metrics to my achievements, making my sales results much more compelling to recruiters.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted by professionals worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how ResumeAI has helped thousands of job seekers land their dream roles 
            at top companies across various industries.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="h-8 w-8 text-blue-600 opacity-20" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 lg:p-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-white">2M+</div>
              <div className="text-gray-300">Happy Users</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-white">4.9/5</div>
              <div className="text-gray-300">Average Rating</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-white">67%</div>
              <div className="text-gray-300">More Interviews</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-white">30s</div>
              <div className="text-gray-300">Analysis Time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;