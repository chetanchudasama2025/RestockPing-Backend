const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function resetDatabase() {
  try {
    console.log('⚠️  WARNING: This will delete ALL data from your database!');
    console.log('📝 This script is for DEVELOPMENT use only!');
    
    // Check if environment variables are set
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.error('❌ Missing Supabase environment variables!');
      console.error('Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your .env file');
      process.exit(1);
    }

    // Create Supabase client with service role key for admin operations
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    console.log('🔄 Resetting database...');
    
    // Drop all tables (this will also drop the schema)
    const resetSQL = `
      DROP SCHEMA IF EXISTS public CASCADE;
      CREATE SCHEMA public;
      GRANT ALL ON SCHEMA public TO postgres;
      GRANT ALL ON SCHEMA public TO public;
    `;

    try {
      const { error } = await supabase.rpc('exec_sql', { sql: resetSQL });
      
      if (error) {
        console.log('⚠️  exec_sql function not available');
        console.log('📝 Please reset manually in Supabase SQL Editor:');
        console.log('1. Go to your Supabase project dashboard');
        console.log('2. Click "SQL Editor" in the left sidebar');
        console.log('3. Run this SQL:');
        console.log('   DROP SCHEMA IF EXISTS public CASCADE;');
        console.log('   CREATE SCHEMA public;');
        console.log('   GRANT ALL ON SCHEMA public TO postgres;');
        console.log('   GRANT ALL ON SCHEMA public TO public;');
      } else {
        console.log('✅ Database reset successfully!');
        console.log('📝 Now run "npm run db:setup" to recreate the database structure');
      }
      
    } catch (resetError) {
      console.log('⚠️  Could not reset database automatically');
      console.log('📝 Please reset manually in Supabase SQL Editor');
    }

  } catch (error) {
    console.error('❌ Error resetting database:', error.message);
  }
}

// Run the reset
resetDatabase();
