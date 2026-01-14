// State management
let currentPhase = 1;
let completedExercises = 0;
let independentScore = 0;
let answeredIndependent = new Set();
let independentAnswers = {};

// Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Shuffle all choice buttons in guided and independent practice
function shuffleAllChoices() {
    // Shuffle guided practice choices
    document.querySelectorAll('.step-container .choices, .exercise-container .choices').forEach(choicesContainer => {
        const buttons = Array.from(choicesContainer.querySelectorAll('.choice-btn'));
        shuffleArray(buttons);
        buttons.forEach(btn => choicesContainer.appendChild(btn));
    });

    // Shuffle independent practice choices
    document.querySelectorAll('.independent-problem .choices').forEach(choicesContainer => {
        const buttons = Array.from(choicesContainer.querySelectorAll('.choice-btn'));
        shuffleArray(buttons);
        buttons.forEach(btn => choicesContainer.appendChild(btn));
    });
}

// Phase navigation
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase++;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase--;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

function updatePhaseDots() {
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentPhase) {
            dot.classList.add('completed');
        } else if (index + 1 === currentPhase) {
            dot.classList.add('active');
        }
    });
}

// Exercise 1 functions - Area of a Rectangle
function checkStep1Ex1(answer) {
    const resultEl = document.getElementById('ex1-result1');
    const buttons = document.querySelectorAll('#ex1-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Length = |8 - 2| = 6';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step1').classList.remove('active');
            document.getElementById('ex1-step2').classList.remove('hidden');
            document.getElementById('ex1-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Try again. |8 - 2| = 6';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex1(answer) {
    const resultEl = document.getElementById('ex1-result2');
    const buttons = document.querySelectorAll('#ex1-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Width = |4 - 1| = 3';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step2').classList.remove('active');
            document.getElementById('ex1-step3').classList.remove('hidden');
            document.getElementById('ex1-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '|4 - 1| = 3';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex1(answer) {
    const resultEl = document.getElementById('ex1-result3');
    const buttons = document.querySelectorAll('#ex1-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Area = 6 x 3 = 18 square units';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step3').classList.remove('active');
            document.getElementById('ex1-step4').classList.remove('hidden');
            document.getElementById('ex1-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '6 x 3 = 18';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 2 functions - Area of a Triangle (Base and Height)
function checkStep1Ex2(answer) {
    const resultEl = document.getElementById('ex2-result1');
    const buttons = document.querySelectorAll('#ex2-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Base = |10 - 0| = 10';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step1').classList.remove('active');
            document.getElementById('ex2-step2').classList.remove('hidden');
            document.getElementById('ex2-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'The base lies on the x-axis: |10 - 0| = 10';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex2(answer) {
    const resultEl = document.getElementById('ex2-result2');
    const buttons = document.querySelectorAll('#ex2-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Height = 6 (y-coordinate of C)';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step2').classList.remove('active');
            document.getElementById('ex2-step3').classList.remove('hidden');
            document.getElementById('ex2-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'The height is the y-coordinate of C = 6';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex2(answer) {
    const resultEl = document.getElementById('ex2-result3');
    const buttons = document.querySelectorAll('#ex2-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! (1/2) x 10 x 6 = 30';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step3').classList.remove('active');
            document.getElementById('ex2-step4').classList.remove('hidden');
            document.getElementById('ex2-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '(1/2) x 10 x 6 = 30';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 3 functions - Area Using Shoelace Formula
function checkStep1Ex3(answer) {
    const resultEl = document.getElementById('ex3-result1');
    const buttons = document.querySelectorAll('#ex3-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 1(2-6) = 1(-4) = -4';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step1').classList.remove('active');
            document.getElementById('ex3-step2').classList.remove('hidden');
            document.getElementById('ex3-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '1(2-6) = 1(-4) = -4';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex3(answer) {
    const resultEl = document.getElementById('ex3-result2');
    const buttons = document.querySelectorAll('#ex3-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 5(6-2) = 5(4) = 20';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step2').classList.remove('active');
            document.getElementById('ex3-step3').classList.remove('hidden');
            document.getElementById('ex3-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '5(6-2) = 5(4) = 20';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex3(answer) {
    const resultEl = document.getElementById('ex3-result3');
    const buttons = document.querySelectorAll('#ex3-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 3(2-2) = 3(0) = 0';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step3').classList.remove('active');
            document.getElementById('ex3-step4').classList.remove('hidden');
            document.getElementById('ex3-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '3(2-2) = 3(0) = 0';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex3(answer) {
    const resultEl = document.getElementById('ex3-result4');
    const buttons = document.querySelectorAll('#ex3-step4 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! (1/2)|16| = 8 square units';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step4').classList.remove('active');
            document.getElementById('ex3-step5').classList.remove('hidden');
            document.getElementById('ex3-step5').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '(1/2)|16| = 8';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 4 functions - Real-World Application
function checkStep1Ex4(answer) {
    const resultEl = document.getElementById('ex4-result1');
    const buttons = document.querySelectorAll('#ex4-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Length = 12 units';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step1').classList.remove('active');
            document.getElementById('ex4-step2').classList.remove('hidden');
            document.getElementById('ex4-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '|12 - 0| = 12';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex4(answer) {
    const resultEl = document.getElementById('ex4-result2');
    const buttons = document.querySelectorAll('#ex4-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Width = 8 units';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step2').classList.remove('active');
            document.getElementById('ex4-step3').classList.remove('hidden');
            document.getElementById('ex4-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '|8 - 0| = 8';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex4(answer) {
    const resultEl = document.getElementById('ex4-result3');
    const buttons = document.querySelectorAll('#ex4-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Area = 96 square units';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step3').classList.remove('active');
            document.getElementById('ex4-step4').classList.remove('hidden');
            document.getElementById('ex4-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '12 x 8 = 96';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep4Ex4(answer) {
    const resultEl = document.getElementById('ex4-result4');
    const buttons = document.querySelectorAll('#ex4-step4 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 96 x 100 = 9600 square feet';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step4').classList.remove('active');
            document.getElementById('ex4-step5').classList.remove('hidden');
            document.getElementById('ex4-step5').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '1 sq unit = 10 x 10 = 100 sq ft, so 96 x 100 = 9600';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep5Ex4(answer) {
    const resultEl = document.getElementById('ex4-result5');
    const buttons = document.querySelectorAll('#ex4-step5 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 9600 x $0.50 = $4800';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step5').classList.remove('active');
            document.getElementById('ex4-step6').classList.remove('hidden');
            document.getElementById('ex4-step6').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Total cost = 9600 x $0.50 = $4800';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Complete exercise and show next
function completeExercise(exerciseNum) {
    completedExercises++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises complete
        document.getElementById('phase3Next').disabled = false;
    }
}

// Correct answers for all 20 questions (aligned with FL Standard MA.912.GR.3.4)
const correctAnswers = {
    1: '20 square units',
    2: '24 square units',
    3: '16 square units',
    4: 'A = (1/2)bh',
    5: '24 square units',
    6: '45 square units',
    7: '0',
    8: '28 square units',
    9: '32 square units',
    10: '6 units',
    11: '12 square units',
    12: '$100',
    13: 'Shoelace Formula',
    14: '48 square units',
    15: '6 units',
    16: 'To ensure a positive area',
    17: '900 sq ft',
    18: '84 square units',
    19: 'Enclosing Rectangle Method',
    20: '$200'
};

const TOTAL_QUESTIONS = 20;

// Independent practice
function checkIndependent(questionNum, answer) {
    if (answeredIndependent.has(questionNum)) return;

    answeredIndependent.add(questionNum);
    const resultEl = document.getElementById(`ind${questionNum}-result`);
    const buttons = document.querySelectorAll(`.independent-problem:nth-child(${questionNum + 1}) .choice-btn`);

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        independentScore++;
        resultEl.textContent = '✓ Correct!';
        resultEl.className = 'result-inline correct';
        independentAnswers[questionNum] = { correct: true };
    } else {
        resultEl.textContent = `✗ Correct answer: ${correctAnswers[questionNum]}`;
        resultEl.className = 'result-inline incorrect';
        independentAnswers[questionNum] = { correct: false };
    }

    document.getElementById('independentScore').textContent = independentScore;

    if (answeredIndependent.size === TOTAL_QUESTIONS) {
        document.getElementById('finalScore').style.display = 'block';
        document.getElementById('finalScoreNumber').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
        document.getElementById('phase4Next').disabled = false;
        updateFinalResults();
    }
}

// Update final results in Phase 5
function updateFinalResults() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/${4 + TOTAL_QUESTIONS}`;
}

// Print functions
function printWorksheet() {
    window.print();
}

function printResults() {
    // Prepare print content
    let resultsHTML = '';

    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const answered = independentAnswers[i];
        const status = answered ? (answered.correct ? '✓ Correct' : '✗ Incorrect') : 'Not answered';
        resultsHTML += `<p>Question ${i}: ${status} (Answer: ${correctAnswers[i]})</p>`;
    }

    document.getElementById('printIndependentResults').innerHTML = resultsHTML;
    document.getElementById('printFinalScore').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
    document.getElementById('printPercentage').textContent = `${Math.round((independentScore/TOTAL_QUESTIONS) * 100)}%`;
    document.getElementById('printResults').style.display = 'block';

    window.print();
}

// Restart lesson
function restartLesson() {
    // Reset state
    currentPhase = 1;
    completedExercises = 0;
    independentScore = 0;
    answeredIndependent = new Set();
    independentAnswers = {};

    // Reset UI
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset guided practice
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exercise${i}`).style.display = i === 1 ? 'block' : 'none';

        // Exercise 1, 2 have 4 steps; Exercise 3 has 5 steps; Exercise 4 has 6 steps
        const maxSteps = i === 4 ? 6 : (i === 3 ? 5 : 4);

        for (let j = 1; j <= maxSteps; j++) {
            const stepEl = document.getElementById(`ex${i}-step${j}`);
            if (stepEl) {
                if (j === 1) {
                    stepEl.classList.add('visible', 'active');
                    stepEl.classList.remove('hidden');
                } else {
                    stepEl.classList.remove('visible', 'active');
                    stepEl.classList.add('hidden');
                }
            }

            const resultEl = document.getElementById(`ex${i}-result${j}`);
            if (resultEl) {
                resultEl.textContent = '';
                resultEl.className = 'result-badge';
            }
        }

        const buttons = document.querySelectorAll(`#exercise${i} .choice-btn`);
        buttons.forEach(btn => btn.disabled = false);
    }

    document.getElementById('phase3Next').disabled = true;

    // Reset independent practice
    document.getElementById('independentScore').textContent = '0';
    document.querySelectorAll('.independent-problem .choice-btn').forEach(btn => btn.disabled = false);
    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const resultEl = document.getElementById(`ind${i}-result`);
        if (resultEl) {
            resultEl.textContent = '';
            resultEl.className = 'result-inline';
        }
    }
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase4Next').disabled = true;

    updateProgress();
    updatePhaseDots();
    shuffleAllChoices();
    window.scrollTo(0, 0);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    updatePhaseDots();
    shuffleAllChoices();

    // Add click handlers to phase dots
    document.querySelectorAll('.phase-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const phase = parseInt(this.getAttribute('data-phase'));
            if (phase <= currentPhase || this.classList.contains('completed')) {
                document.getElementById(`phase${currentPhase}`).classList.remove('active');
                currentPhase = phase;
                document.getElementById(`phase${currentPhase}`).classList.add('active');
                updateProgress();
                updatePhaseDots();
                window.scrollTo(0, 0);
            }
        });
    });
});
