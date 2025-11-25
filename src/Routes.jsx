import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import NotFound from "./pages/NotFound.jsx";
import TextEmailUpload from './pages/text-email-upload';
import LandingPage from './pages/landing-page';
import UserDashboard from './pages/user-dashboard';
import ImageUpload from './pages/image-upload';
import ResultsAnalysis from './pages/results-analysis';
import VideoUpload from './pages/video-upload';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/text-email-upload" element={<TextEmailUpload />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/image-upload" element={<ImageUpload />} />
        <Route path="/results-analysis" element={<ResultsAnalysis />} />
        <Route path="/video-upload" element={<VideoUpload />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
