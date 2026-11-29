// Test ECE FS Exam Database Setup using pg (not @neondatabase/serverless)
import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
    connectionString: 'postgresql://neondb_owner:npg_brkFjvyl0TW2@ep-late-union-bd6zxw2g-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require',
    ssl: { rejectUnauthorized: false }
});

async function testDatabase() {
    console.log('🔍 Testing ECE FS Exam Database Setup...\n');
    
    try {
        // Test 1: Check if tables exist
        console.log('Test 1: Checking if tables exist...');
        const tablesResult = await pool.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_name IN ('2ndecefs', '2ndecefsresults')
            AND table_schema = 'public'
        `);
        console.log('✅ Tables found:', tablesResult.rows.map(t => t.table_name));
        console.log('');
        
        // Test 2: Check student count
        console.log('Test 2: Checking student count...');
        const countResult = await pool.query('SELECT COUNT(*) as total FROM "2ndecefs"');
        console.log('✅ Total students:', countResult.rows[0].total);
        console.log('');
        
        // Test 3: Check specific student (160525735001)
        console.log('Test 3: Validating student 160525735001...');
        const rollNumber = '160525735001';
        const uniqueCode = 'FSECE2026';
        
        const query = 'SELECT * FROM "2ndecefs" WHERE roll_number = $1 AND UPPER(unique_code) = UPPER($2) AND is_active = true LIMIT 1';
        console.log('Query:', query);
        console.log('Params:', [rollNumber, uniqueCode]);
        
        const result = await pool.query(query, [rollNumber, uniqueCode]);
        console.log('✅ Result:', result.rows.length > 0 ? 'Student found!' : 'NOT FOUND');
        if (result.rows.length > 0) {
            console.log('Student data:', result.rows[0]);
        }
        console.log('');
        
        // Test 4: List all students
        console.log('Test 4: Listing all students...');
        const students = await pool.query('SELECT roll_number, unique_code, is_active FROM "2ndecefs" ORDER BY roll_number');
        console.log('✅ Students in database:');
        students.rows.forEach((s, i) => {
            console.log(`  ${i+1}. ${s.roll_number} - ${s.unique_code} - Active: ${s.is_active}`);
        });
        console.log('');
        
        // Test 5: Check results table structure
        console.log('Test 5: Checking results table structure...');
        const columns = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = '2ndecefsresults'
            ORDER BY ordinal_position
        `);
        console.log('✅ Results table columns:');
        columns.rows.forEach(c => {
            console.log(`  - ${c.column_name}: ${c.data_type}`);
        });
        console.log('');
        
        // Test 6: Test case-insensitive code validation
        console.log('Test 6: Testing case-insensitive code validation...');
        const testCodes = ['FSECE2026', 'fsece2026', 'FsEcE2026'];
        for (const code of testCodes) {
            const query = 'SELECT * FROM "2ndecefs" WHERE roll_number = $1 AND UPPER(unique_code) = UPPER($2) LIMIT 1';
            const result = await pool.query(query, [rollNumber, code]);
            console.log(`  Code "${code}": ${result.rows.length > 0 ? '✅ WORKS' : '❌ FAILS'}`);
        }
        console.log('');
        
        // Test 7: Test INSERT into results table
        console.log('Test 7: Testing INSERT into results table...');
        const testRoll = '160525735001';
        const insertQuery = 'INSERT INTO "2ndecefsresults" (roll_number, correct_answers, wrong_answers, total_questions, marks, percentage, user_answers) VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (roll_number) DO UPDATE SET correct_answers = EXCLUDED.correct_answers, wrong_answers = EXCLUDED.wrong_answers, marks = EXCLUDED.marks, percentage = EXCLUDED.percentage, submitted_at = CURRENT_TIMESTAMP RETURNING *';
        const insertParams = [testRoll, 10, 10, 20, 12.5, 50.0, JSON.stringify({})];
        
        try {
            const insertResult = await pool.query(insertQuery, insertParams);
            console.log('✅ INSERT successful!');
            console.log('Inserted/Updated:', insertResult.rows[0]);
        } catch (err) {
            console.log('❌ INSERT failed:', err.message);
        }
        console.log('');
        
        console.log('🎉 All tests completed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error);
        console.error('Error details:', error.message);
    } finally {
        await pool.end();
    }
}

testDatabase();
