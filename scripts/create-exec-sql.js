const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function createExecSqlFunction() {
  try {
    console.log('🔧 Creating exec_sql function...');
    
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

    // Try to create the exec_sql function using a different approach
    console.log('📝 Attempting to create exec_sql function...');
    
    // Method 1: Try using a direct SQL query through the REST API
    try {
      // This is a workaround - we'll try to execute the function creation
      // using a different approach that doesn't require exec_sql to exist
      console.log('🔄 Trying alternative function creation method...');
      
      // For now, we'll provide instructions for manual creation
      console.log('📋 Manual Function Creation Required:');
      console.log('1. Go to your Supabase project dashboard');
      console.log('2. Click "SQL Editor" in the left sidebar');
      console.log('3. Create a new query and paste this SQL:');
      console.log('');
      console.log('CREATE OR REPLACE FUNCTION exec_sql(sql text)');
      console.log('RETURNS void AS $$');
      console.log('BEGIN');
      console.log('  EXECUTE sql;');
      console.log('END;');
      console.log('$$ LANGUAGE plpgsql SECURITY DEFINER;');
      console.log('');
      console.log('4. Click "Run" to execute');
      console.log('5. Then run: npm run db:setup');
      
    } catch (error) {
      console.error('❌ Error:', error.message);
      console.log('📝 Manual function creation required');
    }
    
  } catch (error) {
    console.error('❌ Error creating exec_sql function:', error.message);
  }
}

// Run the function creation
createExecSqlFunction();
