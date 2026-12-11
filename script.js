
const questionBank = [
    {
        question: "Which language is used for web development?",
        options: ["Python", "HTML", "C", "Java"],
        answer: "HTML"
    },
    {
        question: "Which keyword defines a function in Python?",
        options: ["function", "def", "fun", "define"],
        answer: "def"
    },
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/* */", "<!-- -->"],
        answer: "#"
    },
    {
        question: "Which method adds an item to a Python list?",
        options: ["add()", "insert()", "append()", "push()"],
        answer: "append()"
    },
    {
        question: "Which data type stores True or False?",
        options: ["String", "Integer", "Boolean", "Float"],
        answer: "Boolean"
    },
    {
        question: "Which function displays output in Python?",
        options: ["input()", "print()", "display()", "show()"],
        answer: "print()"
    },
    {
        question: "Which operator checks equality in Python?",
        options: ["=", "==", "!=", ">"],
        answer: "=="
    },
    {
        question: "Which loop repeats while a condition is true?",
        options: ["for", "while", "if", "switch"],
        answer: "while"
    },
    {
        question: "Which keyword is used to create a class in Python?",
        options: ["object", "class", "define", "new"],
        answer: "class"
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>"
    },
    {
        question: "Which HTML tag creates a paragraph?",
        options: ["<p>", "<h1>", "<div>", "<br>"],
        answer: "<p>"
    },
    {
        question: "Which CSS property changes text color?",
        options: ["background", "font", "color", "style"],
        answer: "color"
    },
    {
        question: "Which CSS property adds space inside an element?",
        options: ["margin", "padding", "border", "spacing"],
        answer: "padding"
    },
    {
        question: "Which language makes websites interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which JavaScript keyword declares a variable?",
        options: ["var", "int", "define", "string"],
        answer: "var"
    },
    {
        question: "Which method converts JSON into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.parse()"
    },
    {
        question: "Which symbol is used for multiplication?",
        options: ["+", "*", "/", "%"],
        answer: "*"
    },
    {
        question: "What is the result of 10 % 3?",
        options: ["1", "2", "3", "0"],
        answer: "1"
    },
    {
        question: "Which keyword stops a loop?",
        options: ["stop", "exit", "break", "end"],
        answer: "break"
    },
    {
        question: "Which Python function finds the length of a list?",
        options: ["size()", "length()", "len()", "count()"],
        answer: "len()"
    },
    {
        question: "Which data structure stores key-value pairs?",
        options: ["List", "Tuple", "Dictionary", "Set"],
        answer: "Dictionary"
    },
    {
        question: "Which collection does not allow duplicate values?",
        options: ["List", "Set", "Tuple", "String"],
        answer: "Set"
    },
    {
        question: "Which keyword handles exceptions in Python?",
        options: ["try", "catch", "error", "check"],
        answer: "try"
    },
    {
        question: "Which keyword is used to import a module?",
        options: ["include", "using", "import", "require"],
        answer: "import"
    },
    {
        question: "What is the output of 2 ** 3 in Python?",
        options: ["6", "8", "9", "5"],
        answer: "8"
    },
    {
        question: "Which method converts a string to lowercase?",
        options: ["lower()", "small()", "case()", "down()"],
        answer: "lower()"
    },
    {
        question: "Which keyword is used for inheritance in Python?",
        options: ["extends", "inherits", "class", "super"],
        answer: "class"
    },
    {
        question: "What is SQL used for?",
        options: ["Styling", "Database management", "Animation", "Image editing"],
        answer: "Database management"
    },
    {
        question: "Which SQL command retrieves data?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        answer: "SELECT"
    },
    {
        question: "Which SQL command adds new records?",
        options: ["INSERT", "SELECT", "DROP", "ALTER"],
        answer: "INSERT"
    },
    {
        question: "What is a primary key?",
        options: ["Duplicate value", "Unique identifier", "Table name", "Column format"],
        answer: "Unique identifier"
    },
    {
        question: "Which SQL clause filters records?",
        options: ["ORDER BY", "WHERE", "GROUP BY", "JOIN"],
        answer: "WHERE"
    },
    {
        question: "Which SQL command modifies existing records?",
        options: ["INSERT", "UPDATE", "CREATE", "SELECT"],
        answer: "UPDATE"
    },
    {
        question: "Which SQL command removes records?",
        options: ["DELETE", "SELECT", "INSERT", "CREATE"],
        answer: "DELETE"
    },
    {
        question: "What does DBMS stand for?",
        options: ["Database Management System", "Data Backup Main System", "Digital Base Management Software", "Database Memory System"],
        answer: "Database Management System"
    },
    {
        question: "Which data type stores decimal numbers in Python?",
        options: ["int", "str", "float", "bool"],
        answer: "float"
    },
    {
        question: "Which keyword returns a value from a function?",
        options: ["print", "return", "break", "pass"],
        answer: "return"
    },
    {
        question: "What is the first index of a Python list?",
        options: ["0", "1", "-1", "2"],
        answer: "0"
    },
    {
        question: "Which method removes an item from a list?",
        options: ["remove()", "add()", "append()", "push()"],
        answer: "remove()"
    },
    {
        question: "What is OOP?",
        options: ["Object Oriented Programming", "Online Operating Program", "Open Object Process", "Order Of Programming"],
        answer: "Object Oriented Programming"
    },
    {
        question: "Which is an OOP concept?",
        options: ["Encapsulation", "Compilation", "Execution", "Iteration"],
        answer: "Encapsulation"
    },
    {
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Advanced Program Internet", "Application Process Integration", "Applied Programming Input"],
        answer: "Application Programming Interface"
    },
    {
        question: "Which protocol is commonly used for websites?",
        options: ["FTP", "HTTP", "SMTP", "SSH"],
        answer: "HTTP"
    },
    {
        question: "Which HTML attribute provides an image path?",
        options: ["href", "src", "alt", "link"],
        answer: "src"
    },
    {
        question: "Which CSS layout system is one-dimensional?",
        options: ["Grid", "Flexbox", "Table", "Float"],
        answer: "Flexbox"
    },
    {
        question: "Which JavaScript method selects an element by ID?",
        options: ["getElementById()", "queryAll()", "selectId()", "findElement()"],
        answer: "getElementById()"
    },
    {
        question: "Which function converts text to an integer in Python?",
        options: ["str()", "float()", "int()", "bool()"],
        answer: "int()"
    },
    {
        question: "What does Git help developers do?",
        options: ["Edit images", "Version control", "Design websites", "Run databases"],
        answer: "Version control"
    },
    {
        question: "Which platform hosts Git repositories?",
        options: ["GitHub", "Photoshop", "Excel", "PowerPoint"],
        answer: "GitHub"
    }
];

let questions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let audioContext;
let previousQuiz = [];

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function startQuiz() {
    clearInterval(timerInterval);

    // Select 5 new questions without repeating
    let availableQuestions = questionBank.filter(
        q => !previousQuiz.includes(q.question)
    );

    if (availableQuestions.length < 5) {
        previousQuiz = [];
        availableQuestions = [...questionBank];
    }

    questions = shuffle(availableQuestions).slice(0, 5);

    previousQuiz.push(...questions.map(q => q.question));

    currentQuestion = 0;
    score = 0;

    document.getElementById("welcome-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    document.getElementById("confetti-container").innerHTML = "";

    showQuestion();
}

function playSound(type) {
    try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;

        if (!audioContext) audioContext = new Audio();

        if (audioContext.state === "suspended") audioContext.resume();

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        const notes = {
            correct: [600, 850],
            wrong: [250, 180],
            finish: [500, 700, 900]
        };

        const frequencies = notes[type];

        oscillator.type = "sine";
        frequencies.forEach((note, i) => {
            oscillator.frequency.setValueAtTime(
                note, audioContext.currentTime + i * 0.12
            );
        });

        gain.gain.setValueAtTime(0.15, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.001, audioContext.currentTime + frequencies.length * 0.15
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + frequencies.length * 0.15);
    } catch (error) {
        console.log("Sound unavailable");
    }
}

function showQuestion() {
    clearInterval(timerInterval);

    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("score").textContent = `Score: ${score}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progress-bar").style.width =
        (currentQuestion / questions.length * 100) + "%";

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    shuffle(q.options).forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.className = "option";
        button.onclick = () => selectAnswer(button, option);
        optionsDiv.appendChild(button);
    });

    document.getElementById("next-btn").disabled = true;

    startTimer();
}

function startTimer() {
    timeLeft = 15;

    const display = document.getElementById("timer");
    display.textContent = `⏱️ ${timeLeft}s`;
    display.classList.remove("timer-danger");

    timerInterval = setInterval(() => {
        timeLeft--;
        display.textContent = `⏱️ ${timeLeft}s`;

        if (timeLeft <= 5) display.classList.add("timer-danger");

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }
    }, 1000);
}

function timeUp() {
    const correct = questions[currentQuestion].answer;

    document.querySelectorAll(".option").forEach(option => {
        option.disabled = true;

        if (option.textContent === correct) {
            option.classList.add("correct-answer");
        }
    });

    document.getElementById("next-btn").disabled = false;
    playSound("wrong");
}

function selectAnswer(button, selected) {
    clearInterval(timerInterval);

    const correct = questions[currentQuestion].answer;

    document.querySelectorAll(".option").forEach(option => {
        option.disabled = true;
    });

    if (selected === correct) {
        score++;
        button.classList.add("correct-answer");
        playSound("correct");
    } else {
        button.classList.add("wrong-answer");

        document.querySelectorAll(".option").forEach(option => {
            if (option.textContent === correct) {
                option.classList.add("correct-answer");
            }
        });

        playSound("wrong");
    }

    document.getElementById("score").textContent = `Score: ${score}`;
    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);

    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("progress-bar").style.width = "100%";

    document.getElementById("final-score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    document.getElementById("message").textContent =
        score >= 3 ? "Amazing! Great job! 🎉" : "Good try! Keep practicing! 💪";

    playSound("finish");
    createConfetti();
}

function createConfetti() {
    const container = document.getElementById("confetti-container");
    container.innerHTML = "";

    const colors = ["#ff4fa3", "#ffd93d", "#4facfe", "#7c5cff", "#36d399"];

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (2 + Math.random() * 3) + "s";
        piece.style.animationDelay = Math.random() * 2 + "s";
        piece.style.width = "9px";
        piece.style.height = "14px";
        container.appendChild(piece);
    }
}

function restartQuiz() {
    clearInterval(timerInterval);

    document.getElementById("confetti-container").innerHTML = "";
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("welcome-screen").classList.remove("hidden");

    currentQuestion = 0;
    score = 0;
}
