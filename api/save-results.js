// Vercel Serverless Function for Saving Exam Results
// Handles saving student exam results to respective results tables

import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const {
        tableName,
        rollNumber,
        correctAnswers,
        wrongAnswers,
        totalQuestions,
        marks,
        percentage,
        userAnswers
    } = req.body;

    // Validate required fields
    if (!tableName || !rollNumber) {
        return res.status(400).json({ 
            success: false,
            error: 'Table name and roll number are required' 
        });
    }

    try {
        // Initialize Neon connection
        const sql = neon(process.env.NEON_DATABASE_URL);
        
        // Clean table name - remove extra quotes if present
        const cleanTableName = tableName.replace(/"/g, '').trim();
        
        console.log('💾 Attempting to save results:', {
            originalTableName: tableName,
            cleanTableName: cleanTableName,
            rollNumber: rollNumber,
            marks: marks
        });
        
        // Use tagged template with sql.unsafe() for dynamic table name
        const result = await sql`
            INSERT INTO ${sql.unsafe('"' + cleanTableName + '"')} 
            (roll_number, correct_answers, wrong_answers, total_questions, marks, percentage, user_answers) 
            VALUES (${rollNumber}, ${correctAnswers}, ${wrongAnswers}, ${totalQuestions}, ${marks}, ${percentage}, ${JSON.stringify(userAnswers)})
            ON CONFLICT (roll_number) DO UPDATE SET
                correct_answers = EXCLUDED.correct_answers,
                wrong_answers = EXCLUDED.wrong_answers,
                total_questions = EXCLUDED.total_questions,
                marks = EXCLUDED.marks,
                percentage = EXCLUDED.percentage,
                user_answers = EXCLUDED.user_answers,
                submitted_at = CURRENT_TIMESTAMP
            RETURNING *
        `;
        
        console.log('✅ Results saved successfully:', {
            table: cleanTableName,
            rollNumber: rollNumber,
            marks: marks
        });
        
        // Return success
        return res.status(200).json({
            success: true,
            message: 'Results saved successfully',
            data: result[0]
        });
        
    } catch (error) {
        console.error('❌ Error saving results:', error);
        console.error('Query details:', {
            tableName: tableName,
            rollNumber: rollNumber
        });
        return res.status(500).json({
            success: false,
            error: error.message,
            details: 'Failed to save exam results to database',
            tableName: tableName
        });
    }
}
