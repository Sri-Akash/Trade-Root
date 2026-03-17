import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold text-earth-800 mb-6">
          Trade Skills, Build Community 🌿
        </h1>
        <p className="text-xl text-earth-600 max-w-3xl mx-auto mb-8">
          Connect with neighbors to exchange skills and services without money. 
          Fix a leaky tap, teach guitar, get help with coding — all through the power of mutual support.
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/signup" className="btn-primary text-lg px-8 py-3">
            Get Started
          </Link>
          <Link to="/browse" className="btn-secondary text-lg px-8 py-3">
            Browse Skills
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white rounded-2xl p-8 shadow-sm">
        <h2 className="text-3xl font-bold text-earth-800 text-center mb-12">
          How TradeRoot Works
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📝</span>
            </div>
            <h3 className="font-semibold text-earth-800 mb-2">1. Create Profile</h3>
            <p className="text-earth-600">
              List what you can offer and what you're looking for in your neighborhood.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔍</span>
            </div>
            <h3 className="font-semibold text-earth-800 mb-2">2. Find Matches</h3>
            <p className="text-earth-600">
              Our smart algorithm finds direct trades and multi-party chains automatically.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🤝</span>
            </div>
            <h3 className="font-semibold text-earth-800 mb-2">3. Confirm Trade</h3>
            <p className="text-earth-600">
              Both parties agree on scope and timeline before starting the exchange.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🌱</span>
            </div>
            <h3 className="font-semibold text-earth-800 mb-2">4. Earn Root Points</h3>
            <p className="text-earth-600">
              Build reputation and unlock access to higher-value skill listings.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="text-2xl font-bold text-earth-800 mb-4">
            🔗 Multi-Party Trade Chains
          </h3>
          <p className="text-earth-600 mb-4">
            Can't find a direct match? Our algorithm detects circular trades where 
            A helps B, B helps C, and C helps A — everyone gets what they need!
          </p>
          <ul className="space-y-2 text-earth-700">
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Automatic chain detection
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Up to 10 parties in a chain
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Coordinated scheduling
            </li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold text-earth-800 mb-4">
            📍 Hyperlocal by Design
          </h3>
          <p className="text-earth-600 mb-4">
            Limited to a 10km radius to build genuine neighborhood trust and reduce no-shows.
            Meet people you can actually connect with in your community.
          </p>
          <ul className="space-y-2 text-earth-700">
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Maximum 10km radius
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Map-based browsing
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Local community building
            </li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold text-earth-800 mb-4">
            🛡️ Escrow & Dispute Resolution
          </h3>
          <p className="text-earth-600 mb-4">
            Built-in commitment system ensures both parties confirm scope and timeline.
            Disputes handled by high-reputation community members, not central authority.
          </p>
          <ul className="space-y-2 text-earth-700">
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Mutual confirmation required
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Community arbitration panels
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Reputation-based accountability
            </li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold text-earth-800 mb-4">
            👥 Private Trade Circles
          </h3>
          <p className="text-earth-600 mb-4">
            Form private barter pools with friend groups, apartment complexes, or 
            neighborhood associations for more intimate trading communities.
          </p>
          <ul className="space-y-2 text-earth-700">
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Invite-only circles
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Custom circle rules
            </li>
            <li className="flex items-center">
              <span className="text-primary-600 mr-2">✓</span>
              Shared reputation pool
            </li>
          </ul>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Join Your Local Economy?
        </h2>
        <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
          Start trading skills with neighbors today and become part of a thriving 
          alternative economy built on trust and human connection.
        </p>
        <Link to="/signup" className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block">
          Create Free Account
        </Link>
      </section>
    </div>
  );
};

export default HomePage;
