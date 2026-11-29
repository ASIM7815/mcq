// Vercel Serverless Function for Student Validation
// Validates student credentials (roll number + unique code)

import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { rollNumber, uniqueCode, tableName } = req.body;

    // Validate required fields
    if (!rollNumber || !uniqueCode || !tableName) {
        return res.status(400).json({ 
            success: false,
            error: 'Roll number, unique code, and table name are required' 
        });
    }

    try {
        // Initialize Neon connection
        const sql = neon(process.env.NEON_DATABASE_URL);
        
        // Clean table name - remove extra quotes if present
        const cleanTableName = tableName.replace(/"/g, '').trim();
        
        console.log('🔍 Validating student:', {
            originalTableName: tableName,
            cleanTableName: cleanTableName,
            rollNumber: rollNumber,
            uniqueCode: uniqueCode
        });
        
        // Use Neon's tagged template syntax
        // For dynamic table names, we need to use sql.unsafe() or construct carefully
        // Since Neon doesn't allow dynamic identifiers in tagged templates easily,
        // we'll use a workaround: construct the full query with the table name embedded
        
        // Build query with table name directly (validated/cleaned above)
        const query = `SELECT * FROM "${cleanTableName}" WHERE roll_number = $1 AND UPPER(unique_code) = UPPER($2) AND is_active = true LIMIT 1`;
        
        // Execute using the neon function - it returns a function that accepts query strings
        const result = await sql(query, [rollNumber, uniqueCode]);
        
        console.log('Query executed, result count:', result.length);
        
        if (result && result.length > 0) {
            // Student found and credentials are valid
            console.log('✅ Student validated:', rollNumber);
            return res.status(200).json({
                success: true,
                valid: true,
                student: result[0]
            });
        } else {
            // Student not found or credentials invalid
            console.log('❌ Invalid credentials:', {
                table: cleanTableName,
                roll: rollNumber,
                code: uniqueCode
            });
            return res.status(200).json({
                success: true,
                valid: false,
                message: 'Invalid credentials',
                debug: {
                    table: cleanTableName,
                    rollChecked: rollNumber,
                    codeChecked: uniqueCode
                }
            });
        }
        
    } catch (error) {
        console.error('❌ Error validating student:', error);
        console.error('Query details:', {
            tableName: tableName,
            rollNumber: rollNumber
        });
        return res.status(500).json({
            success: false,
            error: error.message,
            details: 'Failed to validate student credentials',
            tableName: tableName
        });
    }
}
