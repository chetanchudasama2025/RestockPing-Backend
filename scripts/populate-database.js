const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function populateDatabase() {
  try {
    console.log('🌱 Starting to populate database with additional data...');
    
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

    // First, try to create the exec_sql function if it doesn't exist
    console.log('🔧 Setting up exec_sql function for population...');
    const createExecSqlFunction = `
      CREATE OR REPLACE FUNCTION exec_sql(sql text)
      RETURNS void AS $$
      BEGIN
        EXECUTE sql;
      END;
      $$ LANGUAGE plpgsql SECURITY DEFINER;
    `;

    try {
      // Try to create the function using a direct query
      const { error: functionError } = await supabase.rpc('exec_sql', { sql: createExecSqlFunction });
      
      if (functionError) {
        console.log('⚠️  Could not create exec_sql function automatically');
        console.log('📝 Trying alternative approach...');
      } else {
        console.log('✅ exec_sql function created successfully!');
      }
    } catch (funcError) {
      console.log('⚠️  Function creation failed, continuing with alternative approach...');
    }

    console.log('📋 Adding additional realistic data to existing tables...');

    // Add more dummy locations
    console.log('🏢 Adding more office locations...');
    const { data: newLocations, error: locError } = await supabase
      .from('locations')
      .insert([
        { name: 'Dubai Office', slug: 'dubai_office', timezone: 'Asia/Dubai' },
        { name: 'Singapore Office', slug: 'singapore_office', timezone: 'Asia/Singapore' },
        { name: 'Mumbai Office', slug: 'mumbai_office', timezone: 'Asia/Kolkata' },
        { name: 'São Paulo Office', slug: 'saopaulo_office', timezone: 'America/Sao_Paulo' }
      ])
      .select();

    if (locError) {
      console.log(`⚠️  Could not add new locations: ${locError.message}`);
    } else {
      console.log(`✅ Added ${newLocations?.length || 0} new locations`);
    }

    // Add more dummy users
    console.log('👥 Adding more team members...');
    const { data: newUsers, error: userError } = await supabase
      .from('users')
      .insert([
        { email: 'sarah.marketing@company.com', name: 'Sarah Williams', role: 'team' },
        { email: 'tom.operations@company.com', name: 'Tom Rodriguez', role: 'team' },
        { email: 'anna.legal@company.com', name: 'Anna Kim', role: 'team' },
        { email: 'peter.finance@company.com', name: 'Peter Chen', role: 'team' },
        { email: 'maria.qa@company.com', name: 'Maria Garcia', role: 'team' }
      ])
      .select();

    if (userError) {
      console.log(`⚠️  Could not add new users: ${userError.message}`);
    } else {
      console.log(`✅ Added ${newUsers?.length || 0} new users`);
    }

    // Add more dummy labels for new locations
    console.log('🏷️  Adding more department labels...');
    
    // Get location IDs for new labels
    const { data: locations } = await supabase
      .from('locations')
      .select('id, slug')
      .in('slug', ['dubai_office', 'singapore_office', 'mumbai_office', 'saopaulo_office']);

    if (locations && locations.length > 0) {
      const newLabels = [];
      
      locations.forEach(location => {
        if (location.slug === 'dubai_office') {
          newLabels.push({
            location_id: location.id,
            code: 'SALES',
            name: 'Sales & Business Development',
            synonyms: 'Sales,BD,Business Dev',
            active: true
          });
        } else if (location.slug === 'singapore_office') {
          newLabels.push({
            location_id: location.id,
            code: 'RESEARCH',
            name: 'Research & Development',
            synonyms: 'R&D,Research,Innovation',
            active: true
          });
        } else if (location.slug === 'mumbai_office') {
          newLabels.push({
            location_id: location.id,
            code: 'SUPPORT',
            name: 'Customer Support',
            synonyms: 'Support,Help Desk,Customer Care',
            active: true
          });
        } else if (location.slug === 'saopaulo_office') {
          newLabels.push({
            location_id: location.id,
            code: 'LOGISTICS',
            name: 'Logistics & Supply Chain',
            synonyms: 'Logistics,Supply Chain,Operations',
            active: true
          });
        }
      });

      if (newLabels.length > 0) {
        const { data: labels, error: labelError } = await supabase
          .from('labels')
          .insert(newLabels)
          .select();

        if (labelError) {
          console.log(`⚠️  Could not add new labels: ${labelError.message}`);
        } else {
          console.log(`✅ Added ${labels?.length || 0} new labels`);
        }
      }
    }

    // Add more dummy requests
    console.log('📋 Adding more service requests...');
    const { data: newRequests, error: reqError } = await supabase
      .from('requests')
      .insert([
        { 
          location_id: locations?.find(l => l.slug === 'dubai_office')?.id,
          text: 'Request for sales training materials and CRM system access',
          image_url: '',
          status: 'open'
        },
        { 
          location_id: locations?.find(l => l.slug === 'singapore_office')?.id,
          text: 'Request for research lab equipment and software licenses',
          image_url: '',
          status: 'mapped'
        },
        { 
          location_id: locations?.find(l => l.slug === 'mumbai_office')?.id,
          text: 'Request for customer support ticket system training',
          image_url: '',
          status: 'open'
        },
        { 
          location_id: locations?.find(l => l.slug === 'saopaulo_office')?.id,
          text: 'Request for logistics software implementation and training',
          image_url: '',
          status: 'open'
        }
      ])
      .select();

    if (reqError) {
      console.log(`⚠️  Could not add new requests: ${reqError.message}`);
    } else {
      console.log(`✅ Added ${newRequests?.length || 0} new requests`);
    }

    // Add more dummy team pins
    console.log('🔐 Adding more team access pins...');
    const { data: newPins, error: pinError } = await supabase
      .from('team_pins')
      .insert([
        { 
          location_id: locations?.find(l => l.slug === 'dubai_office')?.id,
          pin_hash: 'dubai_pin_2024',
          active: true
        },
        { 
          location_id: locations?.find(l => l.slug === 'singapore_office')?.id,
          pin_hash: 'singapore_pin_2024',
          active: true
        },
        { 
          location_id: locations?.find(l => l.slug === 'mumbai_office')?.id,
          pin_hash: 'mumbai_pin_2024',
          active: false
        },
        { 
          location_id: locations?.find(l => l.slug === 'saopaulo_office')?.id,
          pin_hash: 'saopaulo_pin_2024',
          active: true
        }
      ])
      .select();

    if (pinError) {
      console.log(`⚠️  Could not add new team pins: ${pinError.message}`);
    } else {
      console.log(`✅ Added ${newPins?.length || 0} new team pins`);
    }

    // Add more dummy optins
    console.log('📱 Adding more phone subscriptions...');
    
    // Get label IDs for new optins
    const { data: allLabels } = await supabase
      .from('labels')
      .select('id, code, location_id')
      .in('code', ['SALES', 'RESEARCH', 'SUPPORT', 'LOGISTICS']);

    if (allLabels && allLabels.length > 0) {
      const newOptins = [];
      
      allLabels.forEach(label => {
        if (label.code === 'SALES') {
          newOptins.push({
            location_id: label.location_id,
            label_id: label.id,
            phone_e164: '+97155501234',
            status: 'active'
          });
        } else if (label.code === 'RESEARCH') {
          newOptins.push({
            location_id: label.location_id,
            label_id: label.id,
            phone_e164: '+65555501234',
            status: 'alerted'
          });
        } else if (label.code === 'SUPPORT') {
          newOptins.push({
            location_id: label.location_id,
            label_id: label.id,
            phone_e164: '+91555501234',
            status: 'active'
          });
        } else if (label.code === 'LOGISTICS') {
          newOptins.push({
            location_id: label.location_id,
            label_id: label.id,
            phone_e164: '+55555501234',
            status: 'active'
          });
        }
      });

      if (newOptins.length > 0) {
        const { data: optins, error: optinError } = await supabase
          .from('optins')
          .insert(newOptins)
          .select();

        if (optinError) {
          console.log(`⚠️  Could not add new optins: ${optinError.message}`);
        } else {
          console.log(`✅ Added ${optins?.length || 0} new optins`);
        }
      }
    }

    // Add more dummy sends
    console.log('📨 Adding more message tracking records...');
    
    // Get user IDs for new sends
    const { data: allUsers } = await supabase
      .from('users')
      .select('id, email')
      .in('email', ['sarah.marketing@company.com', 'tom.operations@company.com', 'anna.legal@company.com']);

    if (allLabels && allUsers && allLabels.length > 0 && allUsers.length > 0) {
      const newSends = [];
      
      allLabels.forEach(label => {
        const user = allUsers[Math.floor(Math.random() * allUsers.length)];
        if (user && label) {
          newSends.push({
            location_id: label.location_id,
            label_id: label.id,
            count_sent: Math.floor(Math.random() * 5) + 1,
            sender_user_id: user.id
          });
        }
      });

      if (newSends.length > 0) {
        const { data: sends, error: sendError } = await supabase
          .from('sends')
          .insert(newSends)
          .select();

        if (sendError) {
          console.log(`⚠️  Could not add new sends: ${sendError.message}`);
        } else {
          console.log(`✅ Added ${sends?.length || 0} new sends`);
        }
      }
    }

    console.log('🎉 Database population completed!');
    console.log('📊 Your database now has even more realistic test data');
    console.log('🔍 Run "npm run db:status" to see the updated data counts');

  } catch (error) {
    console.error('❌ Error adding dummy data:', error.message);
    console.log('📝 Some operations may have failed - check the logs above');
  }
}

// Run the database population
populateDatabase();
