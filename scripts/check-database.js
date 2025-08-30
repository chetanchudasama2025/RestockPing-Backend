const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function checkDatabase() {
  try {
    console.log('🔍 Checking database status...');
    
    // Check if environment variables are set
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
      console.error('❌ Missing Supabase environment variables!');
      console.error('Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file');
      process.exit(1);
    }

    // Create Supabase client
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_ANON_KEY
    );

    // Check if tables exist
    const expectedTables = [
      'locations',
      'users', 
      'labels',
      'requests',
      'team_pins',
      'optins',
      'sends'
    ];

    console.log('📋 Checking table existence...');
    
    for (const tableName of expectedTables) {
      try {
        const { data, error } = await supabase
          .from(tableName)
          .select('count')
          .limit(1);

        if (error) {
          console.log(`❌ Table '${tableName}': ${error.message}`);
        } else {
          console.log(`✅ Table '${tableName}': EXISTS`);
        }
      } catch (tableError) {
        console.log(`❌ Table '${tableName}': ${tableError.message}`);
      }
    }

    // Check sample data
    console.log('\n📊 Checking sample data...');
    
    try {
      // Check locations
      const { data: locations, error: locError } = await supabase
        .from('locations')
        .select('*');
      
      if (locError) {
        console.log(`❌ Locations data: ${locError.message}`);
      } else {
        console.log(`✅ Locations: ${locations?.length || 0} records found`);
        if (locations && locations.length > 0) {
          console.log(`   📍 Sample locations: ${locations.slice(0, 3).map(l => l.name).join(', ')}`);
        }
      }

      // Check users
      const { data: users, error: userError } = await supabase
        .from('users')
        .select('*');
      
      if (userError) {
        console.log(`❌ Users data: ${userError.message}`);
      } else {
        console.log(`✅ Users: ${users?.length || 0} records found`);
        if (users && users.length > 0) {
          const ownerCount = users.filter(u => u.role === 'owner').length;
          const teamCount = users.filter(u => u.role === 'team').length;
          console.log(`   👥 Roles: ${ownerCount} owners, ${teamCount} team members`);
        }
      }

      // Check labels
      const { data: labels, error: labelError } = await supabase
        .from('labels')
        .select('*');
      
      if (labelError) {
        console.log(`❌ Labels data: ${labelError.message}`);
      } else {
        console.log(`✅ Labels: ${labels?.length || 0} records found`);
        if (labels && labels.length > 0) {
          console.log(`   🏷️  Sample labels: ${labels.slice(0, 3).map(l => l.code).join(', ')}`);
        }
      }

      // Check requests
      const { data: requests, error: reqError } = await supabase
        .from('requests')
        .select('*');
      
      if (reqError) {
        console.log(`❌ Requests data: ${reqError.message}`);
      } else {
        console.log(`✅ Requests: ${requests?.length || 0} records found`);
        if (requests && requests.length > 0) {
          const openCount = requests.filter(r => r.status === 'open').length;
          const mappedCount = requests.filter(r => r.status === 'mapped').length;
          const closedCount = requests.filter(r => r.status === 'closed').length;
          console.log(`   📋 Status: ${openCount} open, ${mappedCount} mapped, ${closedCount} closed`);
        }
      }

    } catch (dataError) {
      console.log(`❌ Error checking data: ${dataError.message}`);
    }

    // Test connection
    console.log('\n🔌 Testing database connection...');
    
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('count')
        .limit(1);

      if (error) {
        console.log(`❌ Connection test failed: ${error.message}`);
      } else {
        console.log('✅ Database connection successful!');
      }
    } catch (connError) {
      console.log(`❌ Connection test failed: ${connError.message}`);
    }

    console.log('\n📝 Database status check completed!');
    
  } catch (error) {
    console.error('❌ Error checking database:', error.message);
  }
}

// Run the check
checkDatabase();
