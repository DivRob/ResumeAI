import React from 'react';
import { FileText, Twitter, Linkedin, Facebook, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">ResumeAI</span>
                <div className="text-xs text-gray-400">Powered by AI</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              AI-powered resume optimization platform trusted by over 2 million professionals worldwide.
            </p>
            <div className="flex space-x-4">
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Mail className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="font-semibold mb-4">Tools</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/resume-scanner" className="text-gray-400 hover:text-white transition-colors">Resume Scanner</a></li>
              <li><a href="/linkedin-review" className="text-gray-400 hover:text-white transition-colors">LinkedIn Review</a></li>
              <li><a href="/job-tracker" className="text-gray-400 hover:text-white transition-colors">Job Tracker</a></li>
              <li><a href="/resume-samples" className="text-gray-400 hover:text-white transition-colors">Resume Samples</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cover Letter Builder</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Resume Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Interview Tips</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Career Advice</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Industry Insights</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400">
            © 2024 ResumeAI. All rights reserved.
          </div>
          <div className="text-sm text-gray-400 mt-4 md:mt-0">
            Made with ❤️ for job seekers worldwide
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;