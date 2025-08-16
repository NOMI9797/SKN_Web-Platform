'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { auth, account } from '@/lib/appwrite';
import { Models } from 'appwrite';
import SessionManager from '@/lib/sessionManager';

interface User extends Models.User<Models.Preferences> {
  // Add any additional user properties here
}

interface UserProfile {
  $id: string;
  name: string;
  email: string;
  referralCode: string;
  sponsorId?: string;
  leftChild?: string;
  rightChild?: string;
  pairsCompleted: number;
  starLevel: number;
  totalEarnings: number;
  joinDate: string;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  refreshUserProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = async () => {
    try {
      // Check if there's an active session first
      const session = await account.getSession('current');
      if (session) {
        // Save session to localStorage
        SessionManager.saveSession(session);
        
        // Only try to get user if we have a valid session
        const currentUser = await account.get();
        setUser(currentUser);
        
        // Try to get user profile from database
        try {
          const profile = await auth.getUserProfile(currentUser.$id);
          if (profile) {
            const userProfileData = profile as unknown as UserProfile;
            setUserProfile(userProfileData);
            SessionManager.saveUserProfile(userProfileData);
          }
        } catch (error) {
          // Silently handle profile errors without console messages
          // Try to get from localStorage as fallback
          const cachedProfile = SessionManager.getUserProfile();
          if (cachedProfile) {
            setUserProfile(cachedProfile);
          }
        }
      } else {
        // Check localStorage for cached session
        const cachedSession = SessionManager.getSession();
        if (cachedSession && !SessionManager.isSessionExpired()) {
          // Try to restore session
          try {
            const currentUser = await account.get();
            setUser(currentUser);
            
            const cachedProfile = SessionManager.getUserProfile();
            if (cachedProfile) {
              setUserProfile(cachedProfile);
            }
          } catch (error) {
            // Session is invalid, clear cache
            SessionManager.clearSession();
            setUser(null);
            setUserProfile(null);
          }
        } else {
          setUser(null);
          setUserProfile(null);
        }
      }
    } catch (error) {
      // If any error occurs, assume user is not authenticated
      setUser(null);
      setUserProfile(null);
      SessionManager.clearSession();
    } finally {
      setIsLoading(false);
    }
  };

  const refreshUserProfile = async () => {
    if (user) {
      try {
        const profile = await auth.getUserProfile(user.$id);
        if (profile) {
          const userProfileData = profile as unknown as UserProfile;
          setUserProfile(userProfileData);
          SessionManager.saveUserProfile(userProfileData);
        }
      } catch (error) {
        // Silently handle profile refresh errors
      }
    }
  };

  const login = async () => {
    try {
      await auth.googleLogin();
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await account.deleteSession('current');
      setUser(null);
      setUserProfile(null);
      SessionManager.clearSession();
    } catch (error) {
      // Silently handle logout errors
      throw error;
    }
  };

  // Check authentication on mount and when window gains focus
  useEffect(() => {
    checkAuth();

    // Listen for window focus to refresh auth state
    const handleFocus = () => {
      checkAuth();
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  // Listen for storage changes (for multi-tab support)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'appwrite_session' || e.key === 'user_profile') {
        checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Auto-refresh session every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      if (!!user) {
        SessionManager.refreshSession();
      }
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [user]);

  const value: AuthContextType = {
    user,
    userProfile,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    checkAuth,
    refreshUserProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
} 