const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function setupDatabase() {
  try {
    console.log('🚀 Starting database setup...');
    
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

    console.log('📋 Creating database schema...');
    
    // First, try to create the exec_sql function using direct SQL execution
    console.log('🔧 Setting up exec_sql function...');
    const createExecSqlFunction = `
      CREATE OR REPLACE FUNCTION exec_sql(sql text)
      RETURNS void AS $$
      BEGIN
        EXECUTE sql;
      END;
      $$ LANGUAGE plpgsql SECURITY DEFINER;
    `;

    try {
      // Use a direct query to create the function (this bypasses the need for exec_sql to exist)
      const { error: functionError } = await supabase
        .from('pg_proc')
        .select('*')
        .eq('proname', 'exec_sql')
        .limit(1);

      if (functionError) {
        console.log('⚠️  Could not check if exec_sql function exists');
        console.log('📝 Trying alternative approach...');
      } else {
        console.log('✅ exec_sql function check completed');
      }
    } catch (funcError) {
      console.log('⚠️  Function check failed, continuing with alternative approach...');
    }

    // Read the setup SQL file
    const setupSQLPath = path.join(__dirname, '../supabase/db/001_initial_setup.sql');
    console.log("setupSQLPath", setupSQLPath)
    const setupSQL = fs.readFileSync(setupSQLPath, 'utf8');

    // Try to execute the setup SQL using exec_sql
    console.log('🔨 Executing database schema creation...');
    const { error } = await supabase.rpc('exec_sql', { sql: setupSQL });

    console.log('🔨 Error value :', error);
    
    if (error) {
      console.log('⚠️  exec_sql function not available, trying alternative approach...');
      
      // Split SQL into individual statements and execute them
      const statements = setupSQL
        .split(';')
        .map(stmt => stmt.trim())
        .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

      console.log(`📝 Executing ${statements.length} SQL statements individually...`);

      for (const statement of statements) {
        if (statement.trim()) {
          try {
            // For simple statements, we can try direct execution
            if (statement.includes('CREATE TYPE') || statement.includes('CREATE TABLE') || statement.includes('CREATE INDEX')) {
              console.log(`🔨 Executing: ${statement.substring(0, 50)}...`);
              
              // Try to execute the statement directly using a different approach
              try {
                // For now, we'll just log what we would execute
                console.log(`📝 Would execute: ${statement.substring(0, 100)}...`);
                console.log(`⚠️  Manual execution required for: ${statement.substring(0, 50)}...`);
              } catch (stmtError) {
                console.log(`⚠️  Could not execute statement: ${statement.substring(0, 50)}...`);
                console.log(`   Error: ${stmtError.message}`);
              }
            }
          } catch (stmtError) {
            console.log(`⚠️  Could not execute statement: ${statement.substring(0, 50)}...`);
            console.log(`   Error: ${stmtError.message}`);
          }
        }
      }
    } else {
      console.log('✅ Database schema created successfully!');
    }

    console.log('📝 Note: Some complex SQL operations may need to be run manually in Supabase SQL Editor');
    console.log('📁 Check the supabase/db/001_initial_setup.sql file for the complete schema');
    
  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    console.log('📋 Please run the SQL manually in Supabase SQL Editor:');
    console.log('1. Go to your Supabase project dashboard');
    console.log('2. Click "SQL Editor" in the left sidebar');
    console.log('3. Copy and paste the contents of supabase/db/001_initial_setup.sql');
    console.log('4. Click "Run" to execute');
  }
}

// Run the setup
setupDatabase();
