# Network Marketing System

A digital network marketing platform built with Next.js, TypeScript, Tailwind CSS, and Appwrite for authentication and backend services.

## Features

- **Google OAuth2 Authentication** - Secure signup and login using Google accounts
- **Responsive Design** - Modern, mobile-friendly UI built with Tailwind CSS
- **Network Marketing Structure** - Binary tree referral system with pair-based earnings
- **Star Level Rewards** - 12 levels of rewards based on network growth
- **Real-time Updates** - Live authentication state management

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Authentication**: Appwrite with Google OAuth2
- **State Management**: React Context API
- **Icons**: Heroicons
- **Styling**: Tailwind CSS with custom gradients and components

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Appwrite Cloud account
- Google Cloud Console project (for OAuth2)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd network-marketing-system
npm install
```

### 2. Appwrite Setup

1. **Create Appwrite Project**
   - Go to [Appwrite Cloud](https://cloud.appwrite.io/)
   - Create a new project
   - Note down your Project ID

2. **Configure OAuth Provider**
   - In your Appwrite project, go to **Auth** → **OAuth2 Providers**
   - Enable Google OAuth2
   - Add your Google OAuth2 credentials

3. **Create Database and Collections**
   - Create a new database
   - Create a `users` collection with the following attributes:
     - `name` (string, required)
     - `email` (string, required, unique)
     - `referralCode` (string, required, unique)
     - `sponsorId` (string, optional)
     - `leftChild` (string, optional)
     - `rightChild` (string, optional)
     - `pairsCompleted` (integer, default: 0)
     - `starLevel` (integer, default: 0)
     - `totalEarnings` (number, default: 0)
     - `joinDate` (datetime, required)

### 3. Google OAuth2 Setup

1. **Google Cloud Console**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google+ API
   - Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client IDs**
   - Set application type to "Web application"
   - Add authorized redirect URIs:
     - `https://your-appwrite-endpoint/auth/callback`
     - `http://localhost:3000/auth/callback` (for development)

2. **Note down your Client ID and Client Secret**

### 4. Environment Configuration

1. **Copy environment template**
   ```bash
   cp .env.local.example .env.local
   ```

2. **Fill in your configuration**
   ```env
   # Appwrite Configuration
   NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id_here
   NEXT_PUBLIC_APPWRITE_DATABASE_ID=your_database_id_here
   NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID=your_users_collection_id_here
   
   # Google OAuth Configuration
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here
   ```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with AuthProvider
│   ├── page.tsx           # Main landing page
│   └── globals.css        # Global styles
├── components/             # Reusable components
│   └── SignupModal.tsx    # Google OAuth signup modal
├── contexts/               # React contexts
│   └── AuthContext.tsx    # Authentication state management
└── lib/                    # Utility libraries
    └── appwrite.ts        # Appwrite client configuration
```

## Authentication Flow

1. **User clicks "Sign Up"**
2. **Google OAuth2 redirect** to Google login
3. **Google redirects back** to Appwrite with authorization code
4. **Appwrite creates session** and redirects to dashboard
5. **User is authenticated** and can access protected features

## Network Marketing Structure

- **Binary Tree**: Each user can refer 2 people (left and right)
- **Pair Completion**: Earnings when both left and right positions are filled
- **Star Levels**: 12 levels with increasing rewards based on network size
- **Earnings Structure**:
  - First pair: 400 PKR (200 + 200)
  - 2nd-99th pairs: 200 PKR each
  - 100th+ pairs: 100 PKR each

## Deployment

### Vercel (Recommended)

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Set environment variables** in Vercel dashboard
4. **Deploy**

### Other Platforms

- **Netlify**: Similar to Vercel
- **AWS Amplify**: Full-stack deployment
- **Docker**: Containerized deployment

## Security Considerations

- All authentication handled by Appwrite
- Environment variables for sensitive data
- HTTPS required for production
- OAuth2 state parameter validation
- Session management with secure cookies

## Support

For technical support or questions about the network marketing system:

- Check Appwrite documentation
- Review Google OAuth2 setup guide
- Contact development team

## License

This project is proprietary software. All rights reserved.

---

**Note**: This is a client project. Please ensure all configurations are properly set up before deployment.
