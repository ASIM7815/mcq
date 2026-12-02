// Modern Exam Portal Script with Anti-Cheat Features
// ISL Engineering College

// ============================================
// GLOBAL VARIABLES
// ============================================

let currentStudent = null;
let examQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let examStarted = false;
let violationDetected = false;
let violationType = null;
let currentSubject = null; // Track which subject (DM or DSA)
let subjectConfig = {
    tableName: '',
    resultsTable: '',
    questionBank: [],
    totalQuestions: 10, // Default 10 questions
    maxMarks: 5 // Default 5 marks
};

// Mobile-friendly anti-cheat variables
let appSwitchTimer = null;
let gracePeriodActive = false;
const GRACE_PERIOD_MS = 10000; // 10 seconds
let isMobile = false;
let countdownInterval = null;
let secondsRemaining = 10;

// Exam timer variables
let examTimer = null;
let examTimeRemaining = 0; // in seconds (will be set from config)

// ============================================
// DOM ELEMENTS
// ============================================

const loginScreen = document.getElementById('loginScreen');
const rulesScreen = document.getElementById('rulesScreen');
const examScreen = document.getElementById('examScreen');
const resultsScreen = document.getElementById('resultsScreen');
const violationModal = document.getElementById('violationModal');
const loadingOverlay = document.getElementById('loadingOverlay');

// ============================================
// LOGIN HANDLING
// ============================================

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const rollNumber = document.getElementById('rollNumber').value.trim();
    const uniqueCode = document.getElementById('uniqueCode').value.trim();
    
    if (!rollNumber || !uniqueCode) {
        alert('Please enter both roll number and unique code');
        return;
    }
    
    showLoading();
    
    // Detect subject based on unique code
    if (uniqueCode.toLowerCase() === 'dm771') {
        currentSubject = 'DM';
        subjectConfig.tableName = '"2ndyearstudentscse"';
        subjectConfig.resultsTable = '"2ndyearstudentscseresults"';
        subjectConfig.questionBank = dmQuestions;
    } else if (uniqueCode.toLowerCase() === 'dsa771') {
        currentSubject = 'DSA';
        subjectConfig.tableName = '"2ndcsedsa"';
        subjectConfig.resultsTable = '"2nddsaresults"';
        subjectConfig.questionBank = dsaQuestions;
    } else if (uniqueCode.toLowerCase() === 'alc771') {
        currentSubject = 'ALC';
        subjectConfig.tableName = '"3rdcsealc"';
        subjectConfig.resultsTable = '"3rdcsealcresults"';
        subjectConfig.questionBank = alcQuestions;
    } else if (uniqueCode.toLowerCase() === 'cs771') {
        currentSubject = 'CS';
        subjectConfig.tableName = '"3rdcsecs"';
        subjectConfig.resultsTable = '"3rdcsecsresults"';
        subjectConfig.questionBank = csQuestions;
    } else if (uniqueCode.toLowerCase() === 'se771') {
        currentSubject = 'SE';
        subjectConfig.tableName = '"3rdcsese"';
        subjectConfig.resultsTable = '"3rdcsesesresults"';
        subjectConfig.questionBank = seQuestions;
    } else if (uniqueCode.toLowerCase() === 'italc771') {
        currentSubject = 'IT ALC';
        subjectConfig.tableName = '"3rditalc"';
        subjectConfig.resultsTable = '"3rditalcresults"';
        subjectConfig.questionBank = italcQuestions;
    } else if (uniqueCode.toLowerCase() === 'ml771') {
        currentSubject = 'IT ML';
        subjectConfig.tableName = '"3rditml"';
        subjectConfig.resultsTable = '"3rditmlresults"';
        subjectConfig.questionBank = itmlQuestions;
    } else if (uniqueCode.toLowerCase() === 'py771') {
        currentSubject = 'IT Python';
        subjectConfig.tableName = '"2nditpython"';
        subjectConfig.resultsTable = '"2nditpythonresults"';
        subjectConfig.questionBank = itpyQuestions;
    } else if (uniqueCode.toLowerCase() === 'dms771') {
        currentSubject = '2nd IT DM';
        subjectConfig.tableName = '"2nditdms"';
        subjectConfig.resultsTable = '"2nditdmsresults"';
        subjectConfig.questionBank = dmQuestions;
    } else if (uniqueCode.toLowerCase() === 'ewp771') {
        currentSubject = '3rd ECE AWP';
        subjectConfig.tableName = '"3rdeceewp"';
        subjectConfig.resultsTable = '"3rdeceewpresults"';
        subjectConfig.questionBank = awpQuestions;
    } else if (uniqueCode.toLowerCase() === 'dsp771') {
        currentSubject = '3rd ECE DSP';
        subjectConfig.tableName = '"3rdecedsp"';
        subjectConfig.resultsTable = '"3rdecedspresults"';
        subjectConfig.questionBank = dspQuestions;
    } else if (uniqueCode.toLowerCase() === 'mpmc771') {
        currentSubject = '3rd ECE MPMC';
        subjectConfig.tableName = '"3rdecempmc"';
        subjectConfig.resultsTable = '"3rdecempmcresults"';
        subjectConfig.questionBank = mpmcQuestions;
    } else if (uniqueCode.toLowerCase() === 'de771') {
        currentSubject = '2nd ECE DE';
        subjectConfig.tableName = '"2ndecede"';
        subjectConfig.resultsTable = '"2ndecederesults"';
        subjectConfig.questionBank = deQuestions;
    } else if (uniqueCode.toLowerCase() === 'signal771') {
        currentSubject = '2nd ECE Signals';
        subjectConfig.tableName = '"2ndecesignal"';
        subjectConfig.resultsTable = '"2ndecesignalresults"';
        subjectConfig.questionBank = signalsQuestions;
    } else if (uniqueCode.toLowerCase() === 'pythonaids117') {
        currentSubject = '2nd AIDS Python';
        subjectConfig.tableName = '"2ndaidspy"';
        subjectConfig.resultsTable = '"2ndaidspyresults"';
        subjectConfig.questionBank = itpyQuestions;
    } else if (uniqueCode.toLowerCase() === 'dsaaids117') {
        currentSubject = '2nd AIDS DSA';
        subjectConfig.tableName = '"2ndaidsdsa"';
        subjectConfig.resultsTable = '"2ndaidsdsaresults"';
        subjectConfig.questionBank = dsaQuestions;
    } else if (uniqueCode.toLowerCase() === 'dmaids117') {
        currentSubject = '2nd AIDS DM';
        subjectConfig.tableName = '"2ndaidsdm"';
        subjectConfig.resultsTable = '"2ndaidsdmresults"';
        subjectConfig.questionBank = dmQuestions;
    } else if (uniqueCode.toLowerCase() === 'aiaids210') {
        currentSubject = '3rd AIDS AI';
        subjectConfig.tableName = '"3rdaidsai"';
        subjectConfig.resultsTable = '"3rdaidsairesults"';
        subjectConfig.questionBank = aiQuestions;
    } else if (uniqueCode.toLowerCase() === 'iotaids210') {
        currentSubject = '3rd AIDS IoT';
        subjectConfig.tableName = '"3rdaidsiot"';
        subjectConfig.resultsTable = '"3rdaidsiotresults"';
        subjectConfig.questionBank = iotQuestions;
    } else if (uniqueCode.toLowerCase() === 'alcaids210') {
        currentSubject = '3rd AIDS ALC';
        subjectConfig.tableName = '"3rdaidsalc"';
        subjectConfig.resultsTable = '"3rdaidsalcresults"';
        subjectConfig.questionBank = alcQuestions;
    } else if (uniqueCode.toLowerCase() === 'fsece2026') {
        currentSubject = '2nd ECE FS Python';
        subjectConfig.tableName = 'FSECE2ND';
        subjectConfig.resultsTable = 'FSECERESULT';
        subjectConfig.questionBank = fspythonQuestions;
        subjectConfig.totalQuestions = 20; // FS exam has 20 questions
        subjectConfig.maxMarks = 25; // FS exam has 25 marks
    } else if (uniqueCode.toLowerCase() === 'fs2026') {
        currentSubject = '2nd ECE FS Python';
        subjectConfig.tableName = 'ECEFS';
        subjectConfig.resultsTable = 'ECEFSRESULT';
        subjectConfig.questionBank = fspythonQuestions;
        subjectConfig.totalQuestions = 20; // FS exam has 20 questions
        subjectConfig.maxMarks = 25; // FS exam has 25 marks
        subjectConfig.examDuration = 30; // 30 minutes timer
    } else if (uniqueCode.toLowerCase() === 'fs2024') {
        currentSubject = '3rd ECE FS Python IoT';
        subjectConfig.tableName = 'FSECESUPPLY';
        subjectConfig.resultsTable = 'FSECESUPPLYRESULT';
        subjectConfig.questionBank = pythoniotQuestions;
        subjectConfig.totalQuestions = 20; // FS exam has 20 questions
        subjectConfig.maxMarks = 25; // FS exam has 25 marks
        subjectConfig.examDuration = 30; // 30 minutes timer
    } else if (uniqueCode.toLowerCase() === 'cse2025') {
        currentSubject = '3rd CSE FS Data Structures';
        subjectConfig.tableName = 'CSEFSEXAM';
        subjectConfig.resultsTable = 'CSEFSRESULT';
        subjectConfig.questionBank = dsacseQuestions;
        subjectConfig.totalQuestions = 25; // 25 questions
        subjectConfig.maxMarks = 25; // 25 marks (1 mark each)
        subjectConfig.examDuration = 30; // 30 minutes timer
    } else if (uniqueCode.toLowerCase() === 'it100') {
        currentSubject = 'IT FS Data Structures';
        subjectConfig.tableName = 'ITFS';
        subjectConfig.resultsTable = 'ITFSRESULTS';
        subjectConfig.questionBank = dsacseQuestions;
        subjectConfig.totalQuestions = 25; // 25 questions
        subjectConfig.maxMarks = 25; // 25 marks (1 mark each)
        subjectConfig.examDuration = 30; // 30 minutes timer
    } else if (uniqueCode.toLowerCase() === 'aids200') {
        currentSubject = 'AIDS FS Data Structures';
        subjectConfig.tableName = 'AIDSFS';
        subjectConfig.resultsTable = 'AIDSFSRESULTS';
        subjectConfig.questionBank = dsacseQuestions;
        subjectConfig.totalQuestions = 25; // 25 questions
        subjectConfig.maxMarks = 25; // 25 marks (1 mark each)
        subjectConfig.examDuration = 30; // 30 minutes timer
    } else {
        hideLoading();
        alert('Invalid unique code! Please check and try again.');
        return;
    }
    
    try {
        // Validate credentials using API
        const response = await fetch('/api/validate-student', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                rollNumber: rollNumber,
                uniqueCode: uniqueCode,
                tableName: subjectConfig.tableName
            })
        });
        
        const data = await response.json();
        
        if (data.success && data.valid) {
            // Check if student has already submitted exam for this subject
            const checkExamResponse = await fetch('/api/db-query', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    query: `SELECT * FROM "${subjectConfig.resultsTable}" WHERE roll_number = $1 LIMIT 1`,
                    params: [rollNumber]
                })
            });
            
            const examData = await checkExamResponse.json();
            
            if (examData.success && examData.rows && examData.rows.length > 0) {
                // Student has already submitted exam
                hideLoading();
                alert(`You have already submitted this exam!\n\nYour Result:\nMarks: ${examData.rows[0].marks}/5\nPercentage: ${examData.rows[0].percentage}%\nCorrect: ${examData.rows[0].correct_answers}\nWrong: ${examData.rows[0].wrong_answers}\n\nYou cannot take the exam again.`);
                return;
            }
            
            // Student hasn't taken exam yet - proceed
            currentStudent = {
                rollNumber: rollNumber,
                uniqueCode: uniqueCode
            };
            
            // Update verification timestamp
            await fetch('/api/db-query', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    query: `UPDATE "${subjectConfig.tableName}" SET verified_at = NOW() WHERE roll_number = $1`,
                    params: [rollNumber]
                })
            });
            
            hideLoading();
            showRulesScreen();
        } else {
            hideLoading();
            alert('Invalid credentials! Please check your roll number and unique code.');
        }
    } catch (error) {
        hideLoading();
        console.error('Login error:', error);
        alert('System error. Please try again.');
    }
});

// ============================================
// SCREEN NAVIGATION
// ============================================

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function showRulesScreen() {
    showScreen(rulesScreen);
}

function showLoading() {
    loadingOverlay.classList.add('active');
}

function hideLoading() {
    loadingOverlay.classList.remove('active');
}

// ============================================
// MOBILE DETECTION
// ============================================

function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
           window.innerWidth <= 768;
}

// ============================================
// START EXAM WITH FULLSCREEN (MANDATORY FOR ALL)
// ============================================

document.getElementById('startExamBtn').addEventListener('click', async () => {
    isMobile = isMobileDevice();
    
    try {
        // Request fullscreen for EVERYONE (mobile + desktop)
        const elem = document.documentElement;
        
        if (elem.requestFullscreen) {
            await elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            await elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            await elem.msRequestFullscreen();
        }
        
        // Start exam after fullscreen is activated
        setTimeout(initializeExam, 500);
        
    } catch (error) {
        alert('Fullscreen is required to start the exam. Please allow fullscreen access.');
        console.error('Fullscreen error:', error);
    }
});

function initializeExam() {
    examStarted = true;
    
    // Get total questions and max marks from config
    const totalQuestions = subjectConfig.totalQuestions || 10;
    const maxMarks = subjectConfig.maxMarks || 5;
    
    // Select random questions from the subject's question bank
    examQuestions = getRandomQuestions(subjectConfig.questionBank, totalQuestions);
    userAnswers = new Array(totalQuestions).fill(null);
    currentQuestionIndex = 0;
    
    // Setup exam timer (default 30 minutes if not specified)
    const examDuration = subjectConfig.examDuration || 30; // minutes
    examTimeRemaining = examDuration * 60; // convert to seconds
    startExamTimer();
    
    // Setup anti-cheat monitoring
    setupAntiCheat();
    
    // Setup back button handler for mobile
    setupBackButtonHandler();
    
    // Display exam screen
    document.getElementById('rollDisplay').textContent = `Roll: ${currentStudent.rollNumber}`;
    showScreen(examScreen);
    displayQuestion();
}

function getRandomQuestions(questions, count) {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// ============================================
// QUESTION DISPLAY
// ============================================

function displayQuestion() {
    const question = examQuestions[currentQuestionIndex];
    const totalQuestions = subjectConfig.totalQuestions || 10;
    
    // Update progress
    document.getElementById('questionProgress').textContent = 
        `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
    
    // Display question
    document.getElementById('questionText').textContent = 
        `${currentQuestionIndex + 1}. ${question.question}`;
    
    // Display options
    const optionsList = document.getElementById('optionsList');
    optionsList.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-item';
        if (userAnswers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.innerHTML = `
            <input 
                type="radio" 
                name="answer" 
                id="option${index}" 
                value="${index}"
                ${userAnswers[currentQuestionIndex] === index ? 'checked' : ''}
            >
            <label for="option${index}" class="option-label">
                ${String.fromCharCode(65 + index)}) ${option}
            </label>
        `;
        
        optionDiv.addEventListener('click', () => {
            selectOption(index);
        });
        
        optionsList.appendChild(optionDiv);
    });
    
    updateNavigationButtons();
}

function selectOption(index) {
    userAnswers[currentQuestionIndex] = index;
    
    // Update UI
    document.querySelectorAll('.option-item').forEach((item, i) => {
        if (i === index) {
            item.classList.add('selected');
            item.querySelector('input').checked = true;
        } else {
            item.classList.remove('selected');
            item.querySelector('input').checked = false;
        }
    });
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const totalQuestions = subjectConfig.totalQuestions || 10;
    
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === totalQuestions - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

// ============================================
// NAVIGATION
// ============================================

document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    const totalQuestions = subjectConfig.totalQuestions || 10;
    if (currentQuestionIndex < totalQuestions - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
});

document.getElementById('submitBtn').addEventListener('click', () => {
    const unanswered = userAnswers.filter(a => a === null).length;
    
    // Show submit confirmation modal
    const submitModal = document.getElementById('submitModal');
    const submitMessage = document.getElementById('submitMessage');
    const unansweredInfo = document.getElementById('unansweredInfo');
    
    if (unanswered > 0) {
        submitMessage.textContent = `You have ${unanswered} unanswered question(s).`;
        unansweredInfo.textContent = 'Are you sure you want to submit?';
    } else {
        submitMessage.textContent = 'All questions answered!';
        unansweredInfo.textContent = 'Ready to submit your exam?';
    }
    
    submitModal.classList.add('active');
});

// Cancel submit button
document.getElementById('cancelSubmitBtn').addEventListener('click', () => {
    document.getElementById('submitModal').classList.remove('active');
});

// Confirm submit button
document.getElementById('confirmSubmitBtn').addEventListener('click', () => {
    document.getElementById('submitModal').classList.remove('active');
    submitExam(false);
});

// Exit confirmation modal handlers
document.getElementById('cancelExitBtn').addEventListener('click', () => {
    // Just close modal and continue exam
    document.getElementById('exitConfirmModal').classList.remove('active');
    console.log('✅ Exit cancelled - continuing exam');
});

document.getElementById('confirmExitBtn').addEventListener('click', () => {
    // Close modal and submit exam
    document.getElementById('exitConfirmModal').classList.remove('active');
    console.log('⚠️ Exit confirmed - submitting exam');
    submitExam(false);
});

// Countdown modal continue button handler
document.getElementById('continueExamBtn').addEventListener('click', async () => {
    console.log('🟢 Continue button clicked!');
    
    // Clear timers
    if (appSwitchTimer) {
        clearTimeout(appSwitchTimer);
        appSwitchTimer = null;
    }
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
    
    gracePeriodActive = false;
    hideCountdownModal();
    
    console.log('🔄 Attempting to re-enter fullscreen...');
    
    // Re-enter fullscreen and continue
    await reenterFullscreenAndContinue();
});

// ============================================
// SUBMIT EXAM
// ============================================

async function submitExam(isViolation = false) {
    if (!examStarted) return;
    
    examStarted = false;
    
    // Stop the exam timer
    stopExamTimer();
    
    // Get total questions and max marks from config
    const totalQuestions = subjectConfig.totalQuestions || 10;
    const maxMarks = subjectConfig.maxMarks || 5;
    
    // Calculate results
    let correctAnswers = 0;
    let wrongAnswers = 0;
    
    examQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            correctAnswers++;
        } else if (userAnswers[index] !== null) {
            wrongAnswers++;
        }
    });
    
    const marks = (correctAnswers / totalQuestions) * maxMarks;
    const percentage = (correctAnswers / totalQuestions) * 100;
    
    // Prepare detailed answers
    const detailedAnswers = examQuestions.map((question, index) => ({
        questionId: question.id,
        question: question.question,
        userAnswer: userAnswers[index],
        correctAnswer: question.correct,
        isCorrect: userAnswers[index] === question.correct
    }));
    
    // Save to database
    try {
        showLoading();
        
        console.log('💾 Saving results to:', subjectConfig.resultsTable);
        console.log('📊 Data:', {
            rollNumber: currentStudent.rollNumber,
            correctAnswers: correctAnswers,
            wrongAnswers: wrongAnswers,
            marks: marks.toFixed(2),
            percentage: percentage.toFixed(2)
        });
        
        const response = await fetch('/api/save-results', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                tableName: subjectConfig.resultsTable,
                rollNumber: currentStudent.rollNumber,
                correctAnswers: correctAnswers,
                wrongAnswers: wrongAnswers,
                totalQuestions: totalQuestions,
                marks: marks.toFixed(2),
                percentage: percentage.toFixed(2),
                userAnswers: detailedAnswers
            })
        });
        
        console.log('📡 API Response Status:', response.status);
        
        const result = await response.json();
        
        console.log('📡 API Response Body:', result);
        
        if (result.success) {
            console.log('✅ Results saved successfully!');
        } else {
            console.error('❌ Failed to save results:', result.error);
            console.error('📋 Full error details:', result);
            // Silently log error - don't show alert to user
        }
        
        hideLoading();
        
    } catch (error) {
        console.error('❌ Error saving results:', error);
        // Silently log error - don't show alert to user
        hideLoading();
    }
    
    // Exit fullscreen ONLY when exam is submitted
    if (document.fullscreenElement) {
        console.log('🖥️ Exiting fullscreen - exam submitted');
        document.exitFullscreen().catch(err => console.log(err));
    }
    
    // Show results
    displayResults(correctAnswers, wrongAnswers, marks, percentage);
}

function displayResults(correct, wrong, marks, percentage) {
    const maxMarks = subjectConfig.maxMarks || 5;
    
    document.getElementById('rollResult').textContent = 
        `Roll Number: ${currentStudent.rollNumber}`;
    
    document.getElementById('marksValue').textContent = 
        `${marks.toFixed(2)} / ${maxMarks}`;
    
    document.getElementById('correctValue').textContent = correct;
    document.getElementById('wrongValue').textContent = wrong;
    document.getElementById('percentageValue').textContent = 
        `${percentage.toFixed(1)}%`;
    
    // Color code marks
    const marksElement = document.getElementById('marksValue');
    if (percentage >= 80) {
        marksElement.style.color = '#10b981';
    } else if (percentage >= 60) {
        marksElement.style.color = '#f59e0b';
    } else {
        marksElement.style.color = '#ef4444';
    }
    
    showScreen(resultsScreen);
    
    // Auto-download PDF file to student's computer
    setTimeout(() => {
        downloadResultsAsPDF(correct, wrong, marks, maxMarks, percentage);
    }, 500);
}

// ============================================
// PDF DOWNLOAD FUNCTION
// ============================================

function downloadResultsAsPDF(correct, wrong, marks, maxMarks, percentage) {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Get exam details
        const examCode = currentStudent.uniqueCode || 'EXAM';
        const rollNumber = currentStudent.rollNumber;
        const submissionTime = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        // Set font
        doc.setFont("helvetica");
        
        // Header - College Name
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text("ISL ENGINEERING COLLEGE", 105, 20, { align: "center" });
        
        // Subtitle
        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        doc.text("Exam Results - Official Record", 105, 28, { align: "center" });
        
        // Line separator
        doc.setLineWidth(0.5);
        doc.line(20, 32, 190, 32);
        
        // Student Details Section
        doc.setFontSize(11);
        doc.setFont("helvetica", "bold");
        let yPos = 45;
        
        doc.text("Roll Number:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(rollNumber, 70, yPos);
        
        yPos += 8;
        doc.setFont("helvetica", "bold");
        doc.text("Exam Code:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(examCode, 70, yPos);
        
        yPos += 8;
        doc.setFont("helvetica", "bold");
        doc.text("Subject:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(currentSubject || 'Exam', 70, yPos);
        
        // Line separator
        yPos += 10;
        doc.setLineWidth(0.5);
        doc.line(20, yPos, 190, yPos);
        
        // Results Section
        yPos += 12;
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("RESULTS", 105, yPos, { align: "center" });
        
        yPos += 15;
        doc.setFontSize(11);
        
        // Marks (Highlighted)
        doc.setFont("helvetica", "bold");
        doc.text("Marks Obtained:", 25, yPos);
        doc.setFontSize(13);
        doc.text(`${marks.toFixed(2)} / ${maxMarks}`, 70, yPos);
        
        yPos += 10;
        doc.setFontSize(11);
        
        // Percentage
        doc.text("Percentage:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(`${percentage.toFixed(2)}%`, 70, yPos);
        
        yPos += 8;
        doc.setFont("helvetica", "bold");
        doc.text("Correct Answers:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(String(correct), 70, yPos);
        
        yPos += 8;
        doc.setFont("helvetica", "bold");
        doc.text("Wrong Answers:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(String(wrong), 70, yPos);
        
        yPos += 8;
        doc.setFont("helvetica", "bold");
        doc.text("Total Questions:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(String(subjectConfig.totalQuestions || 10), 70, yPos);
        
        // Line separator
        yPos += 12;
        doc.setLineWidth(0.5);
        doc.line(20, yPos, 190, yPos);
        
        // Submission timestamp
        yPos += 10;
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("Submitted At:", 25, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(submissionTime, 70, yPos);
        
        // Footer
        yPos += 25;
        doc.setFontSize(9);
        doc.setFont("helvetica", "italic");
        doc.text("This is a computer-generated result.", 105, yPos, { align: "center" });
        
        // Signature line
        yPos += 35;
        doc.setFont("helvetica", "normal");
        doc.line(130, yPos, 180, yPos);
        yPos += 5;
        doc.setFontSize(9);
        doc.text("Invigilator's Signature", 155, yPos, { align: "center" });
        
        // Generate filename
        const filename = `${examCode}_${rollNumber}_Results.pdf`;
        
        // Download PDF
        doc.save(filename);
        
        console.log(`✅ PDF file downloaded: ${filename}`);
        
        // Show download confirmation
        const downloadInfo = document.getElementById('downloadInfo');
        if (downloadInfo) {
            downloadInfo.style.display = 'block';
            downloadInfo.textContent = `✅ PDF downloaded: ${filename}`;
        }
    } catch (error) {
        console.error('❌ Error generating PDF file:', error);
        const downloadInfo = document.getElementById('downloadInfo');
        if (downloadInfo) {
            downloadInfo.style.display = 'block';
            downloadInfo.style.color = '#ef4444';
            downloadInfo.textContent = '⚠️ PDF download failed. Please use Print button.';
        }
    }
}

// ============================================
// PRINT RESULTS FUNCTION
// ============================================

function printResults() {
    window.print();
}

// ============================================
// BACK BUTTON HANDLER (Mobile)
// ============================================

function setupBackButtonHandler() {
    // Push a state to history so back button can be intercepted
    window.history.pushState({ examPage: true }, '', '');
    
    window.addEventListener('popstate', (event) => {
        if (!examStarted) return;
        
        // Push state back to keep user on exam page
        window.history.pushState({ examPage: true }, '', '');
        
        // Show exit confirmation modal WITHOUT exiting fullscreen
        showExitConfirmationModal();
    });
}

function showExitConfirmationModal() {
    const exitModal = document.getElementById('exitConfirmModal');
    if (exitModal) {
        exitModal.classList.add('active');
        console.log('📱 Back button pressed - showing exit confirmation');
    }
}

// ============================================
// ANTI-CHEAT SYSTEM (Mobile-Friendly)
// ============================================

function setupAntiCheat() {
    // Monitor visibility change with grace period (mobile-friendly)
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Monitor window blur with grace period (mobile-friendly)
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    
    // Disable context menu
    document.addEventListener('contextmenu', (e) => {
        if (examStarted) {
            e.preventDefault();
        }
    });
    
    // Disable keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (!examStarted) return;
        
        // Block F12, Ctrl+Shift+I, Ctrl+U, etc.
        if (e.keyCode === 123 || 
            (e.ctrlKey && e.shiftKey && e.keyCode === 73) ||
            (e.ctrlKey && e.keyCode === 85)) {
            e.preventDefault();
        }
    });
    
    console.log('✅ Anti-cheat enabled: visibility & blur monitoring active');
}

// FULLSCREEN HANDLER DISABLED - Causes issues on mobile
// Mobile browsers auto-exit fullscreen on back/app switch, triggering false violations
// Relying on visibility/blur handlers instead with grace period
/*
function handleFullscreenChange() {
    if (!examStarted) return;
    
    // If exit modal is showing, don't trigger violation - user is making a choice
    if (exitModalShowing) {
        console.log('📱 Fullscreen change ignored - exit modal active');
        return;
    }
    
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        // Fullscreen exited - submit exam
        showViolationModal('You exited fullscreen mode.');
        setTimeout(() => {
            violationDetected = true;
            violationType = 'Fullscreen Exit';
            submitExam(true);
        }, 2000);
    }
}
*/

function handleVisibilityChange() {
    if (!examStarted || gracePeriodActive) return;
    
    if (document.hidden) {
        console.log('📱 Tab/App switched - Starting 10s countdown');
        
        // Start grace period timer
        gracePeriodActive = true;
        secondsRemaining = 10;
        
        // Show countdown modal
        showCountdownModal();
        
        // Start countdown
        startCountdown();
        
        appSwitchTimer = setTimeout(() => {
            // Grace period expired without return
            console.log('⚠️ Grace period expired - Submitting exam');
            hideCountdownModal();
            showViolationModal('You were away for too long.');
            setTimeout(() => {
                violationDetected = true;
                violationType = 'Exceeded Grace Period';
                submitExam(true);
            }, 2000);
        }, GRACE_PERIOD_MS);
    } else {
        // User returned to tab
        if (appSwitchTimer && gracePeriodActive) {
            clearTimeout(appSwitchTimer);
            clearInterval(countdownInterval);
            appSwitchTimer = null;
            countdownInterval = null;
            gracePeriodActive = false;
            hideCountdownModal();
            console.log('✅ User returned within grace period');
            
            // Re-enter fullscreen and show same question
            reenterFullscreenAndContinue();
        }
    }
}

function handleWindowBlur() {
    if (!examStarted || gracePeriodActive) return;
    
    // This could be a notification, call, or intentional app switch
    // Start grace period with countdown
    console.log('📱 Window blur detected - Starting countdown');
    gracePeriodActive = true;
    secondsRemaining = 10;
    
    // Show countdown modal
    showCountdownModal();
    
    // Start countdown
    startCountdown();
    
    appSwitchTimer = setTimeout(() => {
        // Grace period expired
        console.log('⚠️ Window blur grace period expired');
        hideCountdownModal();
        showViolationModal('You switched away from the exam for too long.');
        setTimeout(() => {
            violationDetected = true;
            violationType = 'App Switch Timeout';
            submitExam(true);
        }, 2000);
    }, GRACE_PERIOD_MS);
}

function handleWindowFocus() {
    if (!examStarted) return;
    
    // User returned to window
    if (appSwitchTimer && gracePeriodActive) {
        clearTimeout(appSwitchTimer);
        clearInterval(countdownInterval);
        appSwitchTimer = null;
        countdownInterval = null;
        gracePeriodActive = false;
        hideCountdownModal();
        console.log('✅ User returned to exam window');
        
        // Re-enter fullscreen and show same question
        reenterFullscreenAndContinue();
    }
}

function showCountdownModal() {
    const countdownModal = document.getElementById('countdownModal');
    if (countdownModal) {
        document.getElementById('countdownSeconds').textContent = secondsRemaining;
        countdownModal.classList.add('active');
    }
}

function hideCountdownModal() {
    const countdownModal = document.getElementById('countdownModal');
    if (countdownModal) {
        countdownModal.classList.remove('active');
    }
}

function startCountdown() {
    countdownInterval = setInterval(() => {
        secondsRemaining--;
        const countdownElement = document.getElementById('countdownSeconds');
        if (countdownElement) {
            countdownElement.textContent = secondsRemaining;
        }
        
        if (secondsRemaining <= 0) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }
    }, 1000);
}

async function reenterFullscreenAndContinue() {
    try {
        // Request fullscreen again
        const elem = document.documentElement;
        
        if (elem.requestFullscreen) {
            await elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            await elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            await elem.msRequestFullscreen();
        }
        
        console.log('✅ Fullscreen re-entered, continuing with same question');
        
        // Show brief continue message
        showContinueExamPopup();
        
    } catch (error) {
        console.error('Failed to re-enter fullscreen:', error);
        // If fullscreen fails, show continue popup anyway
        showContinueExamPopup();
    }
}

function showContinueExamPopup() {
    const continuePopup = document.getElementById('continueExamPopup');
    if (continuePopup) {
        continuePopup.classList.add('active');
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            continuePopup.classList.remove('active');
        }, 3000);
    }
}

function showViolationModal(message) {
    document.getElementById('violationMessage').textContent = message;
    violationModal.classList.add('active');
}

// ============================================
// INITIALIZATION
// ============================================

console.log('✅ Exam Portal Loaded');
console.log('📚 DM Questions Available:', typeof dmQuestions !== 'undefined' ? dmQuestions.length : 0);
console.log('📚 DSA Questions Available:', typeof dsaQuestions !== 'undefined' ? dsaQuestions.length : 0);
console.log('📚 ALC Questions Available:', typeof alcQuestions !== 'undefined' ? alcQuestions.length : 0);
console.log('🎓 System Ready!');


// ============================================
// EXAM TIMER FUNCTIONS
// ============================================

function startExamTimer() {
    updateTimerDisplay();
    
    examTimer = setInterval(() => {
        examTimeRemaining--;
        updateTimerDisplay();
        
        // Check if time is up
        if (examTimeRemaining <= 0) {
            clearInterval(examTimer);
            examTimer = null;
            console.log('⏰ Time is up! Auto-submitting exam...');
            alert('Time is up! Your exam will be submitted automatically.');
            submitExam(false);
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(examTimeRemaining / 60);
    const seconds = examTimeRemaining % 60;
    
    const timerDisplay = document.getElementById('timerDisplay');
    const timerElement = document.querySelector('.exam-timer');
    
    if (timerDisplay) {
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    
    // Change timer color based on remaining time
    if (timerElement) {
        if (examTimeRemaining <= 60) {
            // Last 1 minute - critical (red, fast pulse)
            timerElement.className = 'exam-timer critical';
        } else if (examTimeRemaining <= 300) {
            // Last 5 minutes - warning (orange)
            timerElement.className = 'exam-timer warning';
        } else {
            // Normal (blue)
            timerElement.className = 'exam-timer';
        }
    }
}

function stopExamTimer() {
    if (examTimer) {
        clearInterval(examTimer);
        examTimer = null;
    }
}
