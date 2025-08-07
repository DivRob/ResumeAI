import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ResumeScanner from './pages/ResumeScanner';
import LinkedInReview from './pages/LinkedInReview';
import JobTracker from './pages/JobTracker';
import ResumeSamples from './pages/ResumeSamples';
import Signup from './pages/Signup';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Features />
              <HowItWorks />
              <Testimonials />
            </>
          } />
          <Route path="/resume-scanner" element={<ResumeScanner />} />
          <Route path="/linkedin-review" element={<LinkedInReview />} />
          <Route path="/job-tracker" element={<JobTracker />} />
          <Route path="/resume-samples" element={<ResumeSamples />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;