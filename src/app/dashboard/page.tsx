'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Navigation from '@/components/Navigation';
import { StarIcon, UsersIcon, CurrencyDollarIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

export default function Dashboard() {
  const { user, userProfile, isAuthenticated, isLoading, logout, refreshUserProfile } = useAuth();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isLoading, isAuthenticated, router]);

  // Refresh user profile when component mounts
  useEffect(() => {
    if (isAuthenticated && user) {
      refreshUserProfile();
    }
  }, [isAuthenticated, user, refreshUserProfile]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to home page
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Unified Navigation */}
      <Navigation />

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to Your Network Marketing Dashboard! 🎉
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            You've successfully joined our network marketing system. Here's what you can do next:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-indigo-50 rounded-xl">
              <UsersIcon className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Refer Friends</h3>
              <p className="text-gray-600">Start building your network by referring 2 people</p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <CurrencyDollarIcon className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Earn Money</h3>
              <p className="text-gray-600">Complete pairs to start earning rewards</p>
            </div>
            <div className="text-center p-6 bg-yellow-50 rounded-xl">
              <StarIcon className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Level Up</h3>
              <p className="text-gray-600">Unlock star levels and bigger rewards</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">
              {userProfile ? (userProfile.leftChild ? 1 : 0) + (userProfile.rightChild ? 1 : 0) : 0}
            </div>
            <div className="text-gray-600">Total Referrals</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {userProfile?.pairsCompleted || 0}
            </div>
            <div className="text-gray-600">Pairs Completed</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">
              {userProfile?.starLevel || 0}
            </div>
            <div className="text-gray-600">Star Level</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {userProfile?.totalEarnings || 0} PKR
            </div>
            <div className="text-gray-600">Total Earnings</div>
          </div>
        </div>

        {/* User Profile Section */}
        {userProfile && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Profile</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium text-gray-900">{userProfile.name}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium text-gray-900">{userProfile.email}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Referral Code:</span>
                  <span className="font-medium text-indigo-600">{userProfile.referralCode}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Join Date:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(userProfile.joinDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Left Position:</span>
                  <span className="font-medium text-gray-900">
                    {userProfile.leftChild ? 'Filled' : 'Empty'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Right Position:</span>
                  <span className="font-medium text-gray-900">
                    {userProfile.rightChild ? 'Filled' : 'Empty'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Sponsor ID:</span>
                  <span className="font-medium text-gray-900">
                    {userProfile.sponsorId || 'None'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-medium text-green-600">Active Member</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Next Steps */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Next Steps to Start Earning</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
              <div>
                <h4 className="font-semibold text-gray-900">Complete Your Profile</h4>
                <p className="text-gray-600">Add your referral code and personal information</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
              <div>
                <h4 className="font-semibold text-gray-900">Refer Your First 2 People</h4>
                <p className="text-gray-600">One on the left, one on the right to complete your first pair</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
              <div>
                <h4 className="font-semibold text-gray-900">Earn Your First 400 PKR</h4>
                <p className="text-gray-600">Get paid immediately when your first pair is completed</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
              <div>
                <h4 className="font-semibold text-gray-900">Keep Growing</h4>
                <p className="text-gray-600">Continue building your network and unlock star level rewards</p>
              </div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h4>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors">
                <span>Share Referral Link</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                <span>View Network Tree</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <button className="flex items-center space-x-2 bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors">
                <span>Earnings History</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 