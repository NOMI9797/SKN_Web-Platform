// Session management utilities
export class SessionManager {
  private static readonly SESSION_KEY = 'appwrite_session';
  private static readonly USER_PROFILE_KEY = 'user_profile';

  // Save session data to localStorage
  static saveSession(sessionData: any): void {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionData));
      }
    } catch (error) {
      // Silently handle localStorage errors
    }
  }

  // Get session data from localStorage
  static getSession(): any | null {
    try {
      if (typeof window !== 'undefined') {
        const session = localStorage.getItem(this.SESSION_KEY);
        return session ? JSON.parse(session) : null;
      }
      return null;
    } catch (error) {
      // Silently handle localStorage errors
      return null;
    }
  }

  // Clear session data
  static clearSession(): void {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(this.SESSION_KEY);
        localStorage.removeItem(this.USER_PROFILE_KEY);
      }
    } catch (error) {
      // Silently handle localStorage errors
    }
  }

  // Save user profile to localStorage
  static saveUserProfile(profile: any): void {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.USER_PROFILE_KEY, JSON.stringify(profile));
      }
    } catch (error) {
      // Silently handle localStorage errors
    }
  }

  // Get user profile from localStorage
  static getUserProfile(): any | null {
    try {
      if (typeof window !== 'undefined') {
        const profile = localStorage.getItem(this.USER_PROFILE_KEY);
        return profile ? JSON.parse(profile) : null;
      }
      return null;
    } catch (error) {
      // Silently handle localStorage errors
      return null;
    }
  }

  // Check if session is expired
  static isSessionExpired(): boolean {
    try {
      const session = this.getSession();
      if (!session) return true;

      // Check if session has expiry time
      if (session.expire && new Date(session.expire) < new Date()) {
        this.clearSession();
        return true;
      }

      return false;
    } catch (error) {
      // Silently handle session expiry errors
      return true;
    }
  }

  // Get session age in minutes
  static getSessionAge(): number {
    try {
      const session = this.getSession();
      if (!session || !session.$createdAt) return 0;

      const createdAt = new Date(session.$createdAt);
      const now = new Date();
      const diffMs = now.getTime() - createdAt.getTime();
      return Math.floor(diffMs / (1000 * 60)); // Convert to minutes
    } catch (error) {
      // Silently handle session age errors
      return 0;
    }
  }

  // Refresh session data
  static refreshSession(): void {
    try {
      const session = this.getSession();
      if (session) {
        // Update session timestamp
        session.lastRefreshed = new Date().toISOString();
        this.saveSession(session);
      }
    } catch (error) {
      // Silently handle session refresh errors
    }
  }
}

// Export default instance
export default SessionManager; 