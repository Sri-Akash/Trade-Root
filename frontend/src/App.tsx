import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Lazy load pages for better performance
const HomePage = React.lazy(() => import('./pages/Home'));
const BrowsePage = React.lazy(() => import('./pages/Browse'));
const MatchesPage = React.lazy(() => import('./pages/Matches'));
const TradesPage = React.lazy(() => import('./pages/Trades'));
const CirclesPage = React.lazy(() => import('./pages/Circles'));
const LoginPage = React.lazy(() => import('./pages/Login'));
const SignupPage = React.lazy(() => import('./pages/Signup'));
const ProfilePage = React.lazy(() => import('./pages/Profile'));
const TradeDetailPage = React.lazy(() => import('./pages/TradeDetail'));

function App() {
  return (
    <div className="min-h-screen bg-earth-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <React.Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/matches" element={<MatchesPage />} />
            <Route path="/trades" element={<TradesPage />} />
            <Route path="/trades/:id" element={<TradeDetailPage />} />
            <Route path="/circles" element={<CirclesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile/:id" element={<ProfilePage />} />
          </Routes>
        </React.Suspense>
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-earth-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold text-earth-800 mb-2">🌿 TradeRoot</h3>
              <p className="text-earth-600 text-sm">
                Building community through skill sharing and mutual support.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-earth-800 mb-2">Quick Links</h4>
              <ul className="space-y-1 text-sm text-earth-600">
                <li><a href="/browse" className="hover:text-primary-600">Browse Skills</a></li>
                <li><a href="/matches" className="hover:text-primary-600">Find Matches</a></li>
                <li><a href="/circles" className="hover:text-primary-600">Trade Circles</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-earth-800 mb-2">Community</h4>
              <ul className="space-y-1 text-sm text-earth-600">
                <li><a href="#" className="hover:text-primary-600">How it Works</a></li>
                <li><a href="#" className="hover:text-primary-600">Safety Guidelines</a></li>
                <li><a href="#" className="hover:text-primary-600">Dispute Resolution</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-earth-100 text-center text-sm text-earth-500">
            © 2024 TradeRoot. Built for stronger communities.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
