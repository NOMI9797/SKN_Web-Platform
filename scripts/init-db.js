// Database Initialization Script for Network Marketing System
// This script helps you verify your Appwrite setup

const { Client, Databases, ID } = require('node-appwrite');

// Configuration - Update these values
const APPWRITE_ENDPOINT = 'https://cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID = 'YOUR_PROJECT_ID_HERE';
const APPWRITE_API_KEY = 'YOUR_API_KEY_HERE'; // You'll need to create this in Appwrite
const DATABASE_ID = 'YOUR_DATABASE_ID_HERE';
const COLLECTION_ID = 'YOUR_COLLECTION_ID_HERE';

// Initialize Appwrite client
const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID)
    .setKey(APPWRITE_API_KEY);

const databases = new Databases(client);

async function initializeDatabase() {
    try {
        console.log('🚀 Initializing Network Marketing System Database...\n');

        // Test database connection
        console.log('1. Testing database connection...');
        const database = await databases.get(DATABASE_ID);
        console.log(`✅ Database connected: ${database.name}\n`);

        // Test collection access
        console.log('2. Testing collection access...');
        const collection = await databases.getCollection(DATABASE_ID, COLLECTION_ID);
        console.log(`✅ Collection accessed: ${collection.name}\n`);

        // List collection attributes
        console.log('3. Collection attributes:');
        const attributes = await databases.listAttributes(DATABASE_ID, COLLECTION_ID);
        attributes.attributes.forEach(attr => {
            console.log(`   - ${attr.key}: ${attr.type} ${attr.required ? '(required)' : '(optional)'}`);
        });

        console.log('\n✅ Database setup is complete and working!');
        console.log('\n📝 Next steps:');
        console.log('   1. Update your .env.local file with the correct IDs');
        console.log('   2. Restart your development server');
        console.log('   3. Test the Google OAuth signup');

    } catch (error) {
        console.error('\n❌ Database setup failed:', error.message);
        console.log('\n🔧 Please check:');
        console.log('   1. Your Project ID is correct');
        console.log('   2. Your Database ID is correct');
        console.log('   3. Your Collection ID is correct');
        console.log('   4. Your API Key has proper permissions');
        console.log('\n📖 See APPWRITE_SETUP.md for detailed instructions');
    }
}

// Run the initialization
if (require.main === module) {
    initializeDatabase();
}

module.exports = { initializeDatabase }; 