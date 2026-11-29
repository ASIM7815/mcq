// Simple Express Server for Localhost Testing
// Connects to Neon PostgreSQL Database

import express from 'express';
import cors from 'cors';
import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const { Pool } = pg;

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Get current directory (ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files from current directory

// Database connection pool with retry configuration
const pool = new Pool({
    connectionString: process.env.NEON_DATABASE_URL || process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
});

// Test database connection (don't fail server if initial test fails)
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.log('⚠️  Initial database connection test failed (will retry on queries)');
        console.log('   Error:', err.message);
    } else {
        console.log('✅ Database connected successfully!');
    }
});

// ============================================
// API ROUTES
// ============================================

// 1. Validate Student
app.post('/api/validate-student', async (req, res) => {
    const { rollNumber, uniqueCode, tableName } = req.body;

    if (!rollNumber || !uniqueCode || !tableName) {
        return res.status(400).json({ 
            success: false,
            error: 'Roll number, unique code, and table name are required' 
        });
    }

    try {
        const cleanTableName = tableName.replace(/"/g, '').trim();
        
        console.log('🔍 Validating student:', {
            table: cleanTableName,
            roll: rollNumber,
            code: uniqueCode
        });

        const query = `
            SELECT * FROM "${cleanTableName}" 
            WHERE roll_number = $1 
            AND UPPER(unique_code) = UPPER($2) 
            AND is_active = true 
            LIMIT 1
        `;
        
        const result = await pool.query(query, [rollNumber, uniqueCode]);
        
        if (result.rows.length > 0) {
            console.log('✅ Student validated:', rollNumber);
            return res.json({
                success: true,
                valid: true,
                student: result.rows[0]
            });
        } else {
            console.log('❌ Invalid credentials');
            return res.json({
                success: true,
                valid: false,
                message: 'Invalid credentials'
            });
        }
    } catch (error) {
        console.error('❌ Validation error:', error.message || error);
        console.error('Full error:', error);
        return res.status(500).json({
            success: false,
            error: error.message || String(error)
        });
    }
});

// 2. Save Results
app.post('/api/save-results', async (req, res) => {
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

    if (!tableName || !rollNumber) {
        return res.status(400).json({ 
            success: false,
            error: 'Table name and roll number are required' 
        });
    }

    try {
        const cleanTableName = tableName.replace(/"/g, '').trim();
        
        console.log('💾 Saving results:', {
            table: cleanTableName,
            roll: rollNumber,
            marks: marks
        });

        const query = `
            INSERT INTO "${cleanTableName}" 
            (roll_number, correct_answers, wrong_answers, total_questions, marks, percentage, user_answers) 
            VALUES ($1, $2, $3, $4, $5, $6, $7)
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
        
        const result = await pool.query(query, [
            rollNumber,
            correctAnswers,
            wrongAnswers,
            totalQuestions,
            marks,
            percentage,
            JSON.stringify(userAnswers)
        ]);
        
        console.log('✅ Results saved successfully!');
        
        return res.json({
            success: true,
            message: 'Results saved successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('❌ Save error:', error.message);
        return res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 3. Check if student already submitted
app.post('/api/check-submission', async (req, res) => {
    const { rollNumber, resultsTable } = req.body;

    if (!rollNumber || !resultsTable) {
        return res.status(400).json({ 
            success: false,
            error: 'Roll number and results table are required' 
        });
    }

    try {
        const cleanTableName = resultsTable.replace(/"/g, '').trim();
        
        const query = `SELECT * FROM "${cleanTableName}" WHERE roll_number = $1 LIMIT 1`;
        const result = await pool.query(query, [rollNumber]);
        
        return res.json({
            success: true,
            submitted: result.rows.length > 0,
            data: result.rows[0] || null
        });
    } catch (error) {
        // If table doesn't exist, student hasn't submitted
        return res.json({
            success: true,
            submitted: false
        });
    }
});

// 4. Generic database query (for testing)
app.post('/api/db-query', async (req, res) => {
    const { query, params } = req.body;

    if (!query) {
        return res.status(400).json({ error: 'Query is required' });
    }

    try {
        const result = await pool.query(query, params || []);
        return res.json({
            success: true,
            rows: result.rows,
            rowCount: result.rows.length
        });
    } catch (error) {
        console.error('Query error:', error.message);
        return res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ============================================
// START SERVER (Local only)
// ============================================

// Only start server if not in Vercel environment
if (process.env.VERCEL !== '1') {
    app.listen(PORT, () => {
        console.log('\n🚀 ======================================');
        console.log(`   Server running on port ${PORT}`);
        console.log(`   📱 Frontend: http://localhost:${PORT}`);
        console.log(`   🔌 API: http://localhost:${PORT}/api`);
        console.log('   ======================================\n');
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
        console.log('SIGTERM received, closing server...');
        pool.end();
        process.exit(0);
    });
}

// Export for Vercel serverless
export default app;
