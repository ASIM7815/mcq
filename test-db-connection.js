import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.NEON_DATABASE_URL || process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

console.log('🔍 Testing database connection...\n');
console.log('Connection string:', (process.env.NEON_DATABASE_URL || process.env.DATABASE_URL).replace(/:[^:@]+@/, ':****@'));

async function testConnection() {
    try {
        // Test 1: Basic connection
        console.log('\n📡 Test 1: Basic connection...');
        const result = await pool.query('SELECT NOW(), version()');
        console.log('✅ Connected successfully!');
        console.log('   Server time:', result.rows[0].now);
        console.log('   PostgreSQL version:', result.rows[0].version.split('\n')[0]);

        // Test 2: Check if ECEFS table exists
        console.log('\n📋 Test 2: Checking if ECEFS table exists...');
        const tableCheck = await pool.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_name = 'ECEFS' 
            AND table_schema = 'public'
        `);
        
        if (tableCheck.rows.length > 0) {
            console.log('✅ Table "ECEFS" exists!');
            
            // Test 3: Count students
            const countResult = await pool.query('SELECT COUNT(*) FROM "ECEFS"');
            console.log('   Total students:', countResult.rows[0].count);
            
            // Test 4: Show students
            const studentsResult = await pool.query('SELECT roll_number, unique_code FROM "ECEFS" ORDER BY roll_number LIMIT 5');
            console.log('   First 5 students:');
            studentsResult.rows.forEach(s => {
                console.log(`   - ${s.roll_number} (${s.unique_code})`);
            });
        } else {
            console.log('❌ Table "ECEFS" does NOT exist!');
            console.log('   👉 Run setup-ecefs-database.sql in Neon Console first!');
        }

        // Test 5: Check if ECEFSRESULT table exists
        console.log('\n📊 Test 3: Checking if ECEFSRESULT table exists...');
        const resultsTableCheck = await pool.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_name = 'ECEFSRESULT' 
            AND table_schema = 'public'
        `);
        
        if (resultsTableCheck.rows.length > 0) {
            console.log('✅ Table "ECEFSRESULT" exists!');
            const countResult = await pool.query('SELECT COUNT(*) FROM "ECEFSRESULT"');
            console.log('   Total submissions:', countResult.rows[0].count);
        } else {
            console.log('❌ Table "ECEFSRESULT" does NOT exist!');
            console.log('   👉 Run setup-ecefs-database.sql in Neon Console first!');
        }

        console.log('\n✅ All tests completed!\n');

    } catch (error) {
        console.error('\n❌ Connection failed!');
        console.error('Error:', error.message);
        
        if (error.message.includes('ENOTFOUND') || error.message.includes('ETIMEDOUT')) {
            console.error('\n💡 Network issue: Cannot reach Neon database');
            console.error('   - Check your internet connection');
            console.error('   - Verify NEON_DATABASE_URL in .env file');
        } else if (error.message.includes('authentication')) {
            console.error('\n💡 Authentication issue: Check your database credentials');
        } else if (error.message.includes('does not exist')) {
            console.error('\n💡 Table does not exist: Run the SQL setup file in Neon Console');
        }
    } finally {
        await pool.end();
    }
}

testConnection();
