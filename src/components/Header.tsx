import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, Menu, X, ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">ResumeAI</span>
              <div className="text-xs text-gray-500">Powered by AI</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative">
              <button
                onMouseEnter={() => setIsToolsOpen(true)}
                onMouseLeave={() => setIsToolsOpen(false)}
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium"
              >
                <span>Tools</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              
              {isToolsOpen && (
                <div
                  onMouseEnter={() => setIsToolsOpen(true)}
                  onMouseLeave={() => setIsToolsOpen(false)}
                  className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2"
                >
                  <Link
                    to="/resume-scanner"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                  >
                    <div className="font-medium">Resume Scanner</div>
                    <div className="text-xs text-gray-500">Get instant feedback on your resume</div>
                  </Link>
                  <Link
                    to="/linkedin-review"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                  >
                    <div className="font-medium">LinkedIn Review</div>
                    <div className="text-xs text-gray-500">Optimize your LinkedIn profile</div>
                  </Link>
                  <Link
                    to="/job-tracker"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                  >
                    <div className="font-medium">Job Tracker</div>
                    <div className="text-xs text-gray-500">Track your applications</div>
                  </Link>
                </div>
              )}
            </div>
            
            <Link
              to="/resume-samples"
              className={`font-medium ${
                isActive('/resume-samples') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Resume Samples
            </Link>

          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/signup">
            <button className="btn btn-primary">Sign Up</button>
            </Link>
            <Link to="/login">Login</Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              <Link
                to="/resume-scanner"
                className="block text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Resume Scanner
              </Link>
              <Link
                to="/linkedin-review"
                className="block text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                LinkedIn Review
              </Link>
              <Link
                to="/job-tracker"
                className="block text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Job Tracker
              </Link>
              <Link
                to="/resume-samples"
                className="block text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Resume Samples
              </Link>
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <Link to="/signup">
                  <button className="btn btn-primary">Sign Up</button>
                </Link>
                <Link to="/login">Login</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;