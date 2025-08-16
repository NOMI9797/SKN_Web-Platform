'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StarIcon, UsersIcon, CurrencyDollarIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import SignupModal from '@/components/SignupModal';
import Navigation from '@/components/Navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const { user, userProfile, isAuthenticated } = useAuth();

  const handleSignupClick = () => {
    setIsSignupModalOpen(true);
  };

  const starLevels = [
    { level: 1, pairs: "10 / 10", reward: "500 PKR" },
    { level: 2, pairs: "30 / 30", reward: "1,500 PKR" },
    { level: 3, pairs: "100 / 100", reward: "3,000 PKR" },
    { level: 4, pairs: "550 / 550", reward: "25,000 PKR" },
    { level: 5, pairs: "1,100 / 1,100", reward: "35,000 PKR" },
    { level: 6, pairs: "2,500 / 2,500", reward: "60,000 PKR" },
    { level: 7, pairs: "5,000 / 5,000", reward: "1,40,000 PKR" },
    { level: 8, pairs: "10,000 / 10,000", reward: "3,00,000 PKR" },
    { level: 9, pairs: "20,000 / 20,000", reward: "6,00,000 PKR" },
    { level: 10, pairs: "30,000 / 30,000", reward: "10,00,000 PKR" },
    { level: 11, pairs: "40,000 / 40,000", reward: "15,00,000 PKR" },
    { level: 12, pairs: "50,000 / 50,000", reward: "20,00,000 PKR" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Unified Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Earn Money From Home
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join our digital network marketing system and start building your financial future. 
            Pay once, earn continuously through our proven referral system.
          </p>
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
            <div className="text-4xl font-bold text-indigo-600 mb-2">850 PKR</div>
            <div className="text-gray-600">One-time joining fee</div>
            {!isAuthenticated ? (
              <button 
                onClick={handleSignupClick}
                className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Join Now - 850 PKR
              </button>
            ) : (
              <div className="mt-6 space-y-3">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium">You're already a member! 🎉</p>
                </div>
                <Link
                  href="/dashboard"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
                >
                  Go to Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <UsersIcon className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Refer 2 People</h3>
              <p className="text-gray-600">One on the left, one on the right to complete your first pair</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CurrencyDollarIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Earn 400 PKR</h3>
              <p className="text-gray-600">Get paid immediately when your first pair is completed</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <StarIcon className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Grow & Level Up</h3>
              <p className="text-gray-600">Unlock higher star levels and bigger rewards as you expand</p>
            </div>
          </div>
        </div>
      </section>

      {/* Earnings Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Earnings Per Pair
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">400 PKR</div>
              <div className="text-gray-600">First Pair</div>
              <div className="text-sm text-gray-500 mt-2">200 + 200 PKR</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">200 PKR</div>
              <div className="text-gray-600">2nd to 99th Pair</div>
              <div className="text-sm text-gray-500 mt-2">Per pair</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">100 PKR</div>
              <div className="text-gray-600">After 100th Pair</div>
              <div className="text-sm text-gray-500 mt-2">Per pair</div>
            </div>
          </div>
        </div>
      </section>

      {/* Star Levels Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Star Level Rewards
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {starLevels.map((level) => (
              <div key={level.level} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <StarIcon className="w-6 h-6 text-yellow-500 mr-2" />
                    <span className="text-lg font-semibold text-gray-900">Level {level.level}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pairs Required:</span>
                    <span className="font-medium text-gray-900">{level.pairs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Reward:</span>
                    <span className="font-bold text-green-600">{level.reward}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Why Choose Our System?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">One-Time Payment</h3>
                  <p className="text-gray-600">Pay only 850 PKR once. No monthly or yearly fees.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Gmail Registration</h3>
                  <p className="text-gray-600">Simple account creation with just your Gmail address.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Fully Automated</h3>
                  <p className="text-gray-600">Everything works online automatically.</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Continuous Earnings</h3>
                  <p className="text-gray-600">Earn from every pair completion in your network.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Star Level System</h3>
                  <p className="text-gray-600">Unlock bigger rewards as your network grows.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Scalable Income</h3>
                  <p className="text-gray-600">More referrals = more pairs = more income.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Earning?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of successful members who are already earning from home.
          </p>
          <div className="space-y-4">
            {!isAuthenticated ? (
              <button 
                onClick={handleSignupClick}
                className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors mr-4"
              >
                Sign Up Now
              </button>
            ) : (
              <Link
                href="/dashboard"
                className="inline-block bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors mr-4"
              >
                Go to Dashboard
              </Link>
            )}
            <button className="border-2 border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Network Marketing System</h3>
            <p className="text-gray-400 mb-6">
              Helping young people earn money from home through our proven referral system.
            </p>
            <div className="text-sm text-gray-500">
              © 2024 Network Marketing System. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Signup Modal */}
      <SignupModal 
        isOpen={isSignupModalOpen} 
        onClose={() => setIsSignupModalOpen(false)} 
      />
    </div>
  );
}
