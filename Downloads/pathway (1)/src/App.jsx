import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import CaseStudy from './components/CaseStudy';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import DashboardPreview from './components/DashboardPreview';
import GeneratePath from './components/GeneratePath';
import Dashboard from './components/Dashboard';

import CareerOutcomes from './components/CareerOutcomes';
import ComparePaths from './components/ComparePaths';
import TimeSelector from './components/TimeSelector';
import SkillsProgress from './components/SkillsProgress';
import WeeklyPlan from './components/WeeklyPlan';
import Achievements from './components/Achievements';
import ActivityToasts from './components/ActivityToasts';

import DashboardLayout from './components/DashboardLayout';
import PlaceholderPage from './components/PlaceholderPage';

function LandingPage() {
  return (
    <div className="landing-content">
      <Navbar />
      <Hero />
      <DashboardPreview />
      <GeneratePath />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CaseStudy />
      <Pricing />
      
      {/* Newly Added SaaS Extension Sections */}
      <CareerOutcomes />
      <ComparePaths />
      <TimeSelector />
      <SkillsProgress />
      <WeeklyPlan />
      <Achievements />
      
      <Contact />
      <ActivityToasts />
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<PlaceholderPage title="Log In" description="This is a lightweight placeholder for the login page. Authentication flows would be implemented here." />} />
          <Route path="/signup" element={<PlaceholderPage title="Create an Account" description="This is a lightweight placeholder for the signup page. New user registration would happen here." />} />
          
          {/* Dashboard & App Routes */}
          <Route path="/dashboard" element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          } />
          <Route path="/learning" element={
            <DashboardLayout>
              <PlaceholderPage title="My Learning" description="View all your enrolled courses, active paths, and saved materials in one place." />
            </DashboardLayout>
          } />
          <Route path="/progress" element={
            <DashboardLayout>
              <PlaceholderPage title="Your Progress" description="Detailed analytics, learning streaks, and skill mastery tracking." />
            </DashboardLayout>
          } />
          <Route path="/settings" element={
            <DashboardLayout>
              <PlaceholderPage title="Account Settings" description="Manage your profile, preferences, billing, and notification settings." />
            </DashboardLayout>
          } />
          <Route path="/module" element={
            <DashboardLayout>
              <PlaceholderPage title="Interactive Module" description="This is where the actual lesson content, videos, and exercises would live." />
            </DashboardLayout>
          } />
          <Route path="/challenge" element={
            <DashboardLayout>
              <PlaceholderPage title="Skill Challenge" description="Put your knowledge to the test with an interactive coding or design challenge." />
            </DashboardLayout>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
