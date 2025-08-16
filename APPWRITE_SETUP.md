# Appwrite Setup Guide

This guide will help you set up Appwrite for the Network Marketing System.

## 🚀 **Step 1: Create Appwrite Project**

1. Go to [Appwrite Cloud](https://cloud.appwrite.io/)
2. Sign up/Login to your account
3. Click **"Create Project"**
4. Enter project name: `Network Marketing System`
5. Click **"Create"**
6. **Copy your Project ID** (you'll need this for environment variables)

## 🗄️ **Step 2: Create Database**

1. In your project dashboard, go to **"Databases"** in the left sidebar
2. Click **"Create Database"**
3. Enter database name: `network_marketing_db`
4. Click **"Create"**
5. **Copy your Database ID**

## 📋 **Step 3: Create Users Collection**

1. In your database, click **"Create Collection"**
2. Enter collection name: `users`
3. Set collection permissions:
   - **Read**: `role:all` (for now, you can restrict this later)
   - **Write**: `role:all` (for now, you can restrict this later)
   - **Create**: `role:all` (for now, you can restrict this later)
   - **Update**: `role:all` (for now, you can restrict this later)
   - **Delete**: `role:all` (for now, you can restrict this later)
4. Click **"Create"**
5. **Copy your Collection ID**

## 🔧 **Step 4: Add Collection Attributes**

In your `users` collection, add these attributes:

### **Required Attributes:**
1. **name** (String, required)
   - Type: `string`
   - Required: ✅ Yes
   - Default: None

2. **email** (String, required, unique)
   - Type: `string`
   - Required: ✅ Yes
   - Array: ❌ No
   - Default: None

3. **referralCode** (String, required, unique)
   - Type: `string`
   - Required: ✅ Yes
   - Array: ❌ No
   - Default: None

4. **joinDate** (DateTime, required)
   - Type: `datetime`
   - Required: ✅ Yes
   - Default: None

### **Optional Attributes:**
5. **sponsorId** (String, optional)
   - Type: `string`
   - Required: ❌ No
   - Array: ❌ No
   - Default: None

6. **leftChild** (String, optional)
   - Type: `string`
   - Required: ❌ No
   - Array: ❌ No
   - Default: None

7. **rightChild** (String, optional)
   - Type: `string`
   - Required: ❌ No
   - Array: ❌ No
   - Default: None

8. **pairsCompleted** (Integer, optional)
   - Type: `integer`
   - Required: ❌ No
   - Array: ❌ No
   - Default: `0`

9. **starLevel** (Integer, optional)
   - Type: `integer`
   - Required: ❌ No
   - Array: ❌ No
   - Default: `0`

10. **totalEarnings** (Double, optional)
    - Type: `double`
    - Required: ❌ No
    - Array: ❌ No
    - Default: `0`

## 🔐 **Step 5: Configure Google OAuth2**

1. In your project dashboard, go to **"Auth"** → **"OAuth2 Providers"**
2. Find **Google** and click **"Enable"**
3. You'll need to add your Google OAuth2 credentials here
4. **Note**: You'll need to set up Google OAuth2 in Google Cloud Console first

## 📝 **Step 6: Update Environment Variables**

1. Copy `.env.local.example` to `.env.local`
2. Fill in your values:

```env
# Appwrite Configuration
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_APPWRITE_DATABASE_ID=your_database_id_here
NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID=your_collection_id_here

# Google OAuth Configuration
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here
```

## 🧪 **Step 7: Test the Setup**

1. Restart your development server: `npm run dev`
2. Try to sign up with Google
3. Check the browser console for any errors
4. Verify that user data is being created in your Appwrite collection

## ❌ **Common Issues & Solutions**

### **"Database not found" Error:**
- ✅ Make sure you've created the database
- ✅ Check that `NEXT_PUBLIC_APPWRITE_DATABASE_ID` is correct
- ✅ Verify the database ID in your Appwrite dashboard

### **"Collection not found" Error:**
- ✅ Make sure you've created the collection
- ✅ Check that `NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID` is correct
- ✅ Verify the collection ID in your Appwrite dashboard

### **"Project not found" Error:**
- ✅ Make sure you've created the project
- ✅ Check that `NEXT_PUBLIC_APPWRITE_PROJECT_ID` is correct
- ✅ Verify the project ID in your Appwrite dashboard

### **OAuth2 Errors:**
- ✅ Make sure Google OAuth2 is enabled in Appwrite
- ✅ Verify your Google OAuth2 credentials
- ✅ Check that redirect URIs are properly configured

## 🔒 **Security Notes**

- **Never commit `.env.local` to version control**
- **Restrict collection permissions in production**
- **Use environment-specific configurations**
- **Regularly rotate API keys**

## 📞 **Need Help?**

- Check [Appwrite Documentation](https://appwrite.io/docs)
- Review [Appwrite Console](https://console.appwrite.io/)
- Check browser console for detailed error messages

---

**After completing these steps, your Network Marketing System should work without database errors!** 