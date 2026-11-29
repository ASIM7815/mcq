// Test ECE FS Exam Database Setup
import { neon } from '@neondatabase/serverless';

const connectionString = 'postgresql://neondb_owner:npg_brkFjvyl0TW2@ep-late-union-bd6zxw2g-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require';

async function testDatabase() {
    console.log('🔍 Testing ECE FS Exam Database Setup...\n');
    
    try {
        const sql = neon(connectionString);
        
        // Test 1: Check if tables exist
        console.log('Test 1: Checking if tables exist...');
        const tables = await sql`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_name IN ('2ndecefs', '2ndecefsresults')
            AND table_schema = 'public'
        `;
        console.log('✅ Tables found:', tables.map(t => t.table_name));
        console.log('');
        
        // Test 2: Check student count
        console.log('Test 2: Checking student count...');
        const countResult = await sql`SELECT COUNT(*) as total FROM "2ndecefs"`;
        console.log('✅ Total students:', countResult[0].total);
        console.log('');
        
        // Test 3: Check specific student (160525735001)
        console.log('Test 3: Validating student 160525735001...');
        const rollNumber = '160525735001';
        const uniqueCode = 'FSECE2026';
        
        // Test with template literal + sql.query()
        console.log('  Method A: Template literal + sql.query()');
        try {
            const query1 = `SELECT * FROM "2ndecefs" WHERE roll_number = $1 AND UPPER(unique_code) = UPPER($2) AND is_active = true LIMIT 1`;
            console.log('  Query:', query1);
            const result1 = await sql.query(query1, [rollNumber, uniqueCode]);
            console.log('  ✅ Result:', result1.rows.length > 0 ? 'Student found!' : 'NOT FOUND');
            if (result1.rows.length > 0) {
                console.log('  Student data:', result1.rows[0]);
            }
        } catch (err) {
            console.log('  ❌ Error:', err.message);
        }
        console.log('');
        
        // Test with string concatenation + sql.query() (new API method)
        console.log('  Method B: String concatenation + sql.query()');
        try {
            const cleanTableName = '2ndecefs';
            const query2 = 'SELECT * FROM "' + cleanTableName + '" WHERE roll_number = $1 AND UPPER(unique_code) = UPPER($2) AND is_active = true LIMIT 1';
            console.log('  Query:', query2);
            const result2 = await sql.query(query2, [rollNumber, uniqueCode]);
            console.log('  ✅ Result:', result2.rows.length > 0 ? 'Student found!' : 'NOT FOUND');
            if (result2.rows.length > 0) {
                console.log('  Student data:', result2.rows[0]);
            }
        } catch (err) {
            console.log('  ❌ Error:', err.message);
        }
        console.log('');
        
        // Test 4: List all students
        console.log('Test 4: Listing all students...');
        const students = await sql`SELECT roll_number, unique_code, is_active FROM "2ndecefs" ORDER BY roll_number`;
        console.log('✅ Students in database:');
        students.forEach((s, i) => {
            console.log(`  ${i+1}. ${s.roll_number} - ${s.unique_code} - Active: ${s.is_active}`);
        });
        console.log('');
        
        // Test 5: Check results table structure
        console.log('Test 5: Checking results table structure...');
        const columns = await sql`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = '2ndecefsresults'
            ORDER BY ordinal_position
        `;
        console.log('✅ Results table columns:');
        columns.forEach(c => {
            console.log(`  - ${c.column_name}: ${c.data_type}`);
        });
        console.log('');
        
        // Test 6: Test case-insensitive code validation
        console.log('Test 6: Testing case-insensitive code validation...');
        const testCodes = ['FSECE2026', 'fsece2026', 'FsEcE2026'];
        for (const code of testCodes) {
            const query = 'SELECT * FROM "2ndecefs" WHERE roll_number = $1 AND UPPER(unique_code) = UPPER($2) LIMIT 1';
            const result = await sql.query(query, [rollNumber, code]);
            console.log(`  Code "${code}": ${result.rows.length > 0 ? '✅ WORKS' : '❌ FAILS'}`);
        }
        console.log('');
        
        console.log('🎉 All tests completed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error);
        console.error('Error details:', error.message);
        console.error('Stack:', error.stack);
    }
}

testDatabase();
