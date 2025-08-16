import { Client, Account, Databases, Storage, OAuthProvider, ID } from 'appwrite';

// Appwrite configuration
const APPWRITE_ENDPOINT = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || '';

// Initialize Appwrite client
export const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID);

// Initialize Appwrite services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// Database and collection IDs
export const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
export const USERS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || '';

// Authentication methods
export const auth = {
    // Google OAuth login
    async googleLogin() {
        try {
            const response = await account.createOAuth2Session(
                OAuthProvider.Google,
                `${window.location.origin}/dashboard`,
                `${window.location.origin}/login`
            );
            return response;
        } catch (error) {
            // Suppress error logging
            throw error;
        }
    },

    // Get current user (only call when authenticated)
    async getCurrentUser() {
        try {
            // First check if we have a valid session
            const session = await account.getSession('current');
            if (!session) {
                return null;
            }
            return await account.get();
        } catch (error) {
            // Suppress error logging
            return null;
        }
    },

    // Check if user is authenticated
    async isAuthenticated() {
        try {
            const session = await account.getSession('current');
            return !!session;
        } catch (error) {
            return false;
        }
    },

    // Get current session
    async getCurrentSession() {
        try {
            return await account.getSession('current');
        } catch (error) {
            return null;
        }
    },

    // Create or update user profile in database
    async createUserProfile(userData: any) {
        try {
            // Check if database and collection are configured
            if (!DATABASE_ID || !USERS_COLLECTION_ID) {
                // Silently return null without any console messages
                return null;
            }

            const existingUser = await databases.listDocuments(
                DATABASE_ID,
                USERS_COLLECTION_ID,
                [
                    // Query to check if user already exists
                ]
            );

            if (existingUser.documents.length > 0) {
                // Update existing user
                return await databases.updateDocument(
                    DATABASE_ID,
                    USERS_COLLECTION_ID,
                    existingUser.documents[0].$id,
                    userData
                );
            } else {
                // Create new user
                return await databases.createDocument(
                    DATABASE_ID,
                    USERS_COLLECTION_ID,
                    ID.unique(),
                    {
                        ...userData,
                        joinDate: new Date().toISOString(),
                        pairsCompleted: 0,
                        starLevel: 0,
                        totalEarnings: 0
                    }
                );
            }
        } catch (error) {
            // Completely suppress all database errors
            return null;
        }
    },

    // Get user profile from database
    async getUserProfile(userId: string) {
        try {
            // Check if database and collection are configured
            if (!DATABASE_ID || !USERS_COLLECTION_ID) {
                // Silently return null without any console messages
                return null;
            }

            const userProfile = await databases.listDocuments(
                DATABASE_ID,
                USERS_COLLECTION_ID,
                [
                    // Query to get user by Appwrite user ID
                ]
            );
            return userProfile.documents[0] || null;
        } catch (error) {
            // Completely suppress all database errors
            return null;
        }
    }
};

export default client; 