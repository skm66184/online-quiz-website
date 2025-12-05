// User Session Management
let currentUser = null;
let userResults = []; // Store quiz results

// Sample users (in real app, this would be a backend)
const users = [
    { username: "demo", password: "demo123", fullname: "Demo User" },
    { username: "test@example.com", password: "test123", fullname: "Test User" },
];

// Quiz Questions Database - 30 questions
const questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: 3
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
        correct: 1
    },
    {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Hypertext Markdown Language", "Hyperloop Machine Language", "Helicopters Terminals Motorboats Lamborginis"],
        correct: 0
    },
    {
        question: "Which of the following is NOT a programming language?",
        options: ["Python", "HTML", "JavaScript", "Java"],
        correct: 1
    },
    {
        question: "What is the correct way to write a comment in JavaScript?",
        options: ["<!-- This is a comment -->", "// This is a comment", "# This is a comment", "/* This is a comment */"],
        correct: 1
    },
    {
        question: "Which of the following is used for styling web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 1
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Document Order Model", "Data Object Model", "Document Operation Mode"],
        correct: 0
    },
    {
        question: "Which property is used to change the background color in CSS?",
        options: ["color", "background-color", "bgcolor", "bg-color"],
        correct: 1
    },
    {
        question: "What is the correct syntax for referring to an external script file in HTML?",
        options: ["<script href='xxx.js'>", "<script name='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"],
        correct: 2
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: ["<scripting>", "<script>", "<js>", "<javascript>"],
        correct: 1
    },
    {
        question: "What is the correct syntax for a JavaScript object?",
        options: ["let obj = {}; ", "let obj = ();", "let obj = [];", "let obj = <>;"],
        correct: 0
    },
    {
        question: "Which method is used to add elements to an array?",
        options: ["append()", "add()", "push()", "insert()"],
        correct: 2
    },
    {
        question: "What does 'var' do in JavaScript?",
        options: ["Declares a variable", "Creates a function", "Defines a loop", "Stores an array"],
        correct: 0
    },
    {
        question: "Which CSS property is used to set the text color?",
        options: ["text-color", "color", "font-color", "txt-color"],
        correct: 1
    },
    {
        question: "What does 'async' mean in JavaScript?",
        options: ["Automatic", "Asynchronous", "Attached", "Allowed"],
        correct: 1
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<h6>", "<h1>", "<heading>", "<head>"],
        correct: 1
    },
    {
        question: "What is the correct way to select an element by ID in CSS?",
        options: ["#idName", ".idName", "*idName", "@idName"],
        correct: 0
    },
    {
        question: "Which of these is a valid JavaScript data type?",
        options: ["string", "number", "boolean", "All of the above"],
        correct: 3
    },
    {
        question: "How do you create a function in JavaScript?",
        options: ["function myFunc() {}", "func myFunc() {}", "function: myFunc() {}", "create myFunc() {}"],
        correct: 0
    },
    {
        question: "What is the purpose of the 'return' statement in JavaScript?",
        options: ["Loop back", "Exit a function and return a value", "Return to previous page", "Restart the program"],
        correct: 1
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<url>", "<href>"],
        correct: 1
    },
    {
        question: "What does JSON stand for?",
        options: ["JavaScript Object Notation", "Java Syntax Object Name", "JavaScript Online Network", "Java Standard Oriented Notation"],
        correct: 0
    },
    {
        question: "How do you declare an array in JavaScript?",
        options: ["let arr = {}", "let arr = []", "let arr = ()", "let arr = <>"],
        correct: 1
    },
    {
        question: "What is the correct HTML tag for inserting a line break?",
        options: ["<br>", "<break>", "<lb>", "<line>"],
        correct: 0
    },
    {
        question: "Which CSS property is used to set the width of an element?",
        options: ["size", "width", "length", "dimension"],
        correct: 1
    },
    {
        question: "What does 'API' stand for?",
        options: ["Application Programming Interface", "Application Process Implementation", "Advanced Programming Integration", "Application Protocol Information"],
        correct: 0
    },
    {
        question: "How do you add a comment in CSS?",
        options: ["// comment", "# comment", "/* comment */", "-- comment"],
        correct: 2
    },
    {
        question: "Which element is used to define the main content of an HTML page?",
        options: ["<main>", "<content>", "<body>", "<container>"],
        correct: 2
    },
    {
        question: "What does 'console.log()' do in JavaScript?",
        options: ["Creates a log file", "Prints output to the console", "Logs user activity", "Creates a list"],
        correct: 1
    }
];

// Quiz State
let currentQuestion = 0;
let score = 0;
let answers = new Array(questions.length).fill(null);

// Initialize Quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    answers = new Array(questions.length).fill(null);
    
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");
    document.getElementById("resultsScreen").classList.add("hidden");
    
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    
    // Update question number and progress
    document.getElementById("questionNumber").textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    document.getElementById("progressFill").style.width = ((currentQuestion + 1) / questions.length * 100) + "%";
    
    // Display question
    document.getElementById("question").textContent = question.question;
    
    // Display options
    const optionsContainer = document.getElementById("optionsContainer");
    optionsContainer.innerHTML = "";
    
    question.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.className = "option";
        btn.textContent = option;
        
        // If this option was previously selected, mark it
        if (answers[currentQuestion] === index) {
            btn.classList.add("selected");
        }
        
        btn.onclick = () => selectOption(index);
        optionsContainer.appendChild(btn);
    });
    
    // Update button states
    document.getElementById("prevBtn").disabled = currentQuestion === 0;
    document.getElementById("nextBtn").textContent = currentQuestion === questions.length - 1 ? "Finish" : "Next";
}

function selectOption(index) {
    // Remove previous selection
    document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
    
    // Mark new selection
    document.querySelectorAll(".option")[index].classList.add("selected");
    
    // Save answer
    answers[currentQuestion] = index;
}

function nextQuestion() {
    if (answers[currentQuestion] === null) {
        alert("Please select an answer before proceeding!");
        return;
    }
    
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function finishQuiz() {
    // Calculate score
    score = 0;
    answers.forEach((answer, index) => {
        if (answer === questions[index].correct) {
            score++;
        }
    });
    
    // Show results
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("resultsScreen").classList.remove("hidden");
    
    const percentage = Math.round((score / questions.length) * 100);
    document.getElementById("scorePercentage").textContent = percentage + "%";
    document.getElementById("scoreText").textContent = `You scored ${score} out of ${questions.length}`;
    
    // Feedback based on score
    let feedback = "";
    if (percentage === 100) {
        feedback = "Perfect! You're a quiz master!";
    } else if (percentage >= 80) {
        feedback = "Excellent! You know your stuff!";
    } else if (percentage >= 60) {
        feedback = "Good job! Keep it up!";
    } else if (percentage >= 40) {
        feedback = "Not bad! Review the material and try again.";
    } else {
        feedback = "Keep learning! You'll do better next time.";
    }
    
    document.getElementById("feedbackText").textContent = feedback;
    
    // Save result to userResults
    const result = {
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        score: score,
        total: questions.length,
        percentage: percentage,
        feedback: feedback
    };
    
    userResults.push(result);
    localStorage.setItem("userResults", JSON.stringify(userResults));
    updateDashboardStats();
}

function restartQuiz() {
    document.getElementById("startScreen").classList.remove("hidden");
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("resultsScreen").classList.add("hidden");
    document.getElementById("dashboard").classList.add("hidden");
}

// Login and Authentication Functions
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    
    // Find user (simple validation - in real app use backend)
    const user = users.find(u => (u.username === username) && (u.password === password));
    
    if (user) {
        currentUser = user;
        localStorage.setItem("currentUser", JSON.stringify(user));
        
        // Show quiz screens
        document.getElementById("loginScreen").classList.add("hidden");
        document.getElementById("signupScreen").classList.add("hidden");
        document.getElementById("header").classList.remove("hidden");
        document.getElementById("startScreen").classList.remove("hidden");
        
        // Update user display
        document.getElementById("userName").textContent = user.fullname;
        
        // Clear form
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
    } else {
        alert("Invalid username or password!");
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    
    if (name && email && password.length >= 6) {
        // Create new user
        const newUser = {
            username: email,
            password: password,
            fullname: name
        };
        
        users.push(newUser);
        alert("Account created successfully! Please login with your email and password.");
        
        // Clear form and switch to login
        document.getElementById("signupName").value = "";
        document.getElementById("signupEmail").value = "";
        document.getElementById("signupPassword").value = "";
        
        toggleSignup({ preventDefault: () => {} });
    } else {
        alert("Please fill all fields. Password must be at least 6 characters.");
    }
}

function toggleSignup(event) {
    event.preventDefault();
    
    const loginScreen = document.getElementById("loginScreen");
    const signupScreen = document.getElementById("signupScreen");
    
    loginScreen.classList.toggle("hidden");
    signupScreen.classList.toggle("hidden");
}

function logout() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    
    // Hide all screens except login
    document.getElementById("header").classList.add("hidden");
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("resultsScreen").classList.add("hidden");
    document.getElementById("loginScreen").classList.remove("hidden");
    document.getElementById("signupScreen").classList.add("hidden");
    
    // Clear form
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// Check if user is already logged in (on page load)
window.addEventListener("load", () => {
    const savedUser = localStorage.getItem("currentUser");
    const savedResults = localStorage.getItem("userResults");
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        if (savedResults) {
            userResults = JSON.parse(savedResults);
        }
        
        document.getElementById("userName").textContent = currentUser.fullname;
        document.getElementById("dashboardUserName").textContent = currentUser.fullname;
        document.getElementById("header").classList.remove("hidden");
        document.getElementById("loginScreen").classList.add("hidden");
        document.getElementById("startScreen").classList.remove("hidden");
        updateDashboardStats();
    }
});

// Dashboard Functions
function toggleDashboard() {
    const dashboard = document.getElementById("dashboard");
    dashboard.classList.toggle("hidden");
}

function updateDashboardStats() {
    document.getElementById("quizzesCompleted").textContent = userResults.length;
}

function viewResults() {
    if (userResults.length === 0) {
        alert("No quiz results yet. Start a quiz to see results here!");
        return;
    }
    
    let resultsHTML = "<div style='padding: 20px; background: #f9f9f9; border-radius: 10px;'>";
    resultsHTML += "<h3 style='color: #333; margin-bottom: 15px; border-bottom: 2px solid #667eea; padding-bottom: 10px;'>📊 Your Quiz Results</h3>";
    
    userResults.forEach((result, index) => {
        resultsHTML += `
            <div style='background: white; padding: 12px; margin: 10px 0; border-radius: 8px; border-left: 4px solid #667eea;'>
                <div style='display: flex; justify-content: space-between; align-items: center;'>
                    <div>
                        <strong>Quiz ${index + 1}</strong><br>
                        <small style='color: #999;'>${result.date} ${result.time}</small>
                    </div>
                    <div style='text-align: right;'>
                        <strong style='font-size: 1.2em; color: #667eea;'>${result.percentage}%</strong><br>
                        <small>${result.score}/${result.total}</small>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Calculate average
    const averageScore = Math.round(userResults.reduce((sum, r) => sum + r.percentage, 0) / userResults.length);
    resultsHTML += `
        <div style='background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; border-radius: 8px; margin-top: 15px; text-align: center;'>
            <strong>Average Score: ${averageScore}%</strong>
        </div>
    `;
    
    resultsHTML += "</div>";
    
    // Show results in a custom modal
    const modal = document.createElement("div");
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
    `;
    
    const content = document.createElement("div");
    content.style.cssText = `
        background: white;
        border-radius: 12px;
        padding: 20px;
        max-width: 500px;
        max-height: 70vh;
        overflow-y: auto;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;
    
    content.innerHTML = resultsHTML + `
        <button onclick="this.parentElement.parentElement.remove()" style='
            width: 100%;
            padding: 10px;
            margin-top: 15px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        ' onmouseover='this.style.transform="translateY(-2px)"' onmouseout='this.style.transform="translateY(0)"'>
            Close
        </button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    };
}