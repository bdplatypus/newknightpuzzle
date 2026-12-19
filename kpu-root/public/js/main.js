function closeAlertBox() {
    let box = document.querySelector(".alert-box");
    let background = document.querySelector(".alert-box-background");
    box.style.display = "none";
    background.style.display = "none";
    box.innerHTML = "";
}

function alertBox(title, message, buttons=[["OK", function() {null}]]) {
    let box = document.querySelector(".alert-box");
    let background = document.querySelector(".alert-box-background");
    box.style.display = "block";
    background.style.display = "block";
    box.innerHTML = `
        <h2>${title}</h2>
        <p>${message}</p>
        <div class="division-h"></div>
    `
    let divisionH = document.querySelector(".alert-box .division-h");
    for (let button of buttons) {
        let buttonElement = document.createElement("button");
        buttonElement.innerText = button[0];
        buttonElement.addEventListener("click", button[1]);
        buttonElement.addEventListener("click", closeAlertBox);
        divisionH.appendChild(buttonElement);
    }
}

// Helper function for array equality
function equalArray(a, b) {
    if (typeof a == "object") {
        if (a.length != b.length) {
            return false;
        }
        for (let i=0; i<a.length; i++) {
            let ai = a[i]; let bi = b[i];
            if (!equalArray(ai, bi)) {
                return false;
            }
        }
        return true;
    } else {
        return a == b;
    }
}


// Update page content on different tabs
function navHome() {
    // Check for cache gaps
    if (!window.localStorage.getItem("kpu-puzzle") || !window.localStorage.getItem("kpu-progress")) {
        alertBox(
            "Error",
            "Oops, your puzzle suddenly disappeared from the browser's memory. Try reloading the page.",
            [["Reload", function(){window.location.reload()}]]
        )
    }
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    let progress = JSON.parse(window.localStorage.getItem("kpu-progress"));
    let finished = equalArray(progress[progress.length - 1], puzzle.finish);
    if (!finished) {
        document.getElementById("main").innerHTML = `
        <h2>Challenge your mind with The Knight Puzzle</h2>
        <p>A daily puzzle game based on the chess knight.</p>
        <button id="nav-home-learn">Get Started</button>`;
        document.getElementById("nav-home-learn").addEventListener("click", function () {
            navLearn();
            navLinks("header-a-learn");
        })
    } else {
        document.getElementById("main").innerHTML = `
        <h2>Congrats</h2>
        <p>You completed today's puzzle!</p>
        <button id="nav-home-puzzle">Review Puzzle</button>`;
        document.getElementById("nav-home-puzzle").addEventListener("click", function () {
            navPuzzle();
            navLinks("header-a-puzzle");
        })
    }
    
}

function navLearn() {
    // Check for cache gaps
    if (!window.localStorage.getItem("kpu-puzzle")) {
        alertBox(
            "Error",
            "Oops, your puzzle suddenly disappeared from the browser's memory. Try reloading the page.",
            [["Reload", function(){window.location.reload()}]]
        )
    }
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    document.getElementById("main").innerHTML = `
        <img class="kpu-instructions" src="/images/kpu-instructions.svg">
        <h2>How to play</h2>
        <p>Charge the knight piece across the board to the finish square by moving like a chess knight (L-shaped jumps).</p>
        <p>You can only land on white squares — plan your path carefully!</p>
        <p>A new puzzle unlocks every day. Today's challenge requires at least <strong>${puzzle.solution.length-1}</strong> moves to solve.</p>
        <p>There is only one unique solution — can you find the perfect route?</p>
        <button id="nav-learn-puzzle">Play</button>`;
    
    document.getElementById("nav-learn-puzzle").addEventListener("click", function () {
        navPuzzle();
        navLinks("header-a-puzzle");
    })
}

function navArchive() {
    document.getElementById("main").innerHTML = "";
}

function navGrandmaster() {
    document.getElementById("main").innerHTML = "";
}

function navStats() {
    document.getElementById("main").innerHTML = "";
}

function navPuzzle() {
    // Check for cache gaps
    if (!window.localStorage.getItem("kpu-puzzle") || !window.localStorage.getItem("kpu-progress")) {
        alertBox(
            "Error",
            "Oops, your puzzle suddenly disappeared from the browser's memory. Try reloading the page.",
            [["Reload", function(){window.location.reload()}]]
        )
    }
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    let progress = JSON.parse(window.localStorage.getItem("kpu-progress"));
    
    document.getElementById("main").innerHTML = `
        <h2>Puzzle #${datedays}</h2>
        <div class="grid resize-content" id="grid"></div>`;
    
    let grid = document.getElementById("grid");
    let squares = puzzle.squares.split("-");
    let finished = equalArray(progress[progress.length - 1], puzzle.finish);

    // Initialise squares in grid
    for (let i = 0; i < puzzle.width; i++) {
        let row = document.createElement("div");
        for (let j = 0; j < puzzle.width; j++) {
            let square = document.createElement("div");
            switch (squares[i][j]) {
                case "b":
                    square.className = "black square";
                    break;
                case "w":
                    square.className = "white square";
                    break;
                case "k": // Puzzles do not include this letter
                    square.className = "knight player square";
                    break;
                case "q": // Puzzles do not include this letter
                    square.className = "queen player square";
                    break;
                case "f":
                    square.className = "finish square";
                    break;
                default:
                    square.className = "square";
            }
            square.id = `square-${i}-${j}`;
            row.appendChild(square);

            // Event listeners for click
            if (!finished) {
                square.addEventListener("click", function() {
                    clickGrid(j, i);
                });
            }
        }
        grid.appendChild(row);
    }
    if (finished) {
        grid.style.pointerEvents = "none";
    }
    if (finished) {
        // Review mode
        let i = 0;
        let len = progress.length;
        for (let square of progress) {
            x = square[0];
            y = square[1];
            if (i == 0) { // If the start square
                document.getElementById(`square-${y}-${x}`).className = "square player knight";
            } else if (i == len-1) { // If the finish square
                document.getElementById(`square-${y}-${x}`).className = "square finish";
            } else if (puzzle.solution.some((item) => equalArray(item, square))) { // If a correct square
                document.getElementById(`square-${y}-${x}`).className = "square correct";
            } else {
                document.getElementById(`square-${y}-${x}`).className = "square incorrect";
            }
            i++;
        }
    } else {
        // Play mode
        let i = 0;
        let len = progress.length;
        for (let square of progress) {
            x = square[0];
            y = square[1];
            if (i < len-1) {
                document.getElementById(`square-${y}-${x}`).className = "square dot";
            } else {
                document.getElementById(`square-${y}-${x}`).className = "square player knight";
            }
            i++;
        }

        // Reset button
        let bar = document.createElement("div");
        bar.className = "division-h";
        bar.innerHTML = `<p>${progress.length-1}/${puzzle.solution.length-1} moves &middot; <button id="puzzle-reset">Reset</button></p>`;
        document.getElementById("main").appendChild(bar);
        document.getElementById("puzzle-reset").addEventListener("click", function() {
            alertBox("Reset", "Are you sure you want to reset your puzzle progress?", [["Cancel", function() {null}], ["OK", function() {
                resetPuzzleProgress();
                navPuzzle();
            }]])
        });
    }
}

function moveKnightOK(dx, dy) {
    return [
        [1, 2],
        [2, 1],
        [2, -1],
        [1, -2],
        [-1, -2],
        [-2, -1],
        [-2, 1],
        [-1, 2]
    ].some((item) => equalArray(item, [dx, dy]));
}

// Update puzzle content
function clickGrid(x, y) {
    // Check for cache gaps
    if (!window.localStorage.getItem("kpu-progress") || !window.localStorage.getItem("kpu-puzzle")) {
        alertBox(
            "Error",
            "Oops, your puzzle suddenly disappeared from the browser's memory. Try reloading the page.",
            [["Reload", function(){window.location.reload()}]]
        )
    }
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    let progress = JSON.parse(window.localStorage.getItem("kpu-progress"));

    // Validate move - allowed square type AND valid knight move
    let currentPosition = progress[progress.length-1];
    let dx = x-currentPosition[0];
    let dy = y-currentPosition[1];
    let squares = puzzle.squares.split("-");
    const allowedSquares = ["f", "w"];
    let squareMovingTo = squares[y][x];
    if (!moveKnightOK(dx, dy) || !allowedSquares.includes(squareMovingTo)) {
        alertBox(
            "Invalid Move",
            "You can only move in an L-shape onto white squares until you reach the finish square.",
            [["OK", function(){null}]]
        )
        return;
    }

    // Change localstorage
    progress.push([x, y]);
    window.localStorage.setItem("kpu-progress", JSON.stringify(progress));

    // Update screen
    if (squareMovingTo == "f") {
        navHome(); // Finished puzzle
        navLinks("header-a-home");
    } else {
        navPuzzle(); // Update puzzle
    }
}

// Update header tabs
function navLinks(elemId) {
    document.querySelectorAll(".header>nav>a").forEach((e) => {
        if (e.id != elemId) {
            e.classList.remove("selected");
        } else {
            e.classList.add("selected");
        }
    });
    if (elemId == "header-a-stats") {
        document.getElementById("header-a-stats").style.border = "var(--grey-border)";
    } else {
        document.getElementById("header-a-stats").style.border = "var(--no-border)";
    }
}

// Fetching daily puzzle
function getPuzzle(resetDailyProgress=false, navigateHome=false) {
    // Fetch new puzzles and reset daily progress.
    fetch("/puzzles", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ // Fetch auto-converts string to JSON.
            puzzlenumber: datedays,
            puzzletype: "daily",
        }),
    })
    .then(response => response.json())
    .then(response => {
        window.localStorage.setItem("kpu-puzzle", JSON.stringify(response));
    })
    .then(response => {
        if (resetDailyProgress) {
            resetPuzzleProgress();
        }
    })
    .then(response => {
        if (navigateHome) {
            navLinks("header-a-home");
            navHome();
        }
    })
    .catch(error => {
        console.error("Error fetching puzzle: ", error);
        alertBox(
            "Error",
            "There was an error getting the puzzle from the server.",
            [["Try again", function(){getPuzzle(true, true)}]]
        )
    })
}

// Reset localstorage daily progress
function resetPuzzleProgress() {
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    window.localStorage.setItem("kpu-progress", JSON.stringify([puzzle.start]));
}

// Header tab event listeners
document.querySelectorAll(".header>nav>a").forEach((a) => {
    a.addEventListener("click", function () {
        // When clicked:
        // Update header tabs
        navLinks(this.id);

        // Update page content
        if (this.id == "header-a-home") {
            navHome();
        } else if (this.id == "header-a-puzzle") {
            navPuzzle();
        } else if (this.id == "header-a-learn") {
            navLearn();
        } else if (this.id == "header-a-grandmaster") {
            navGrandmaster();
        } else if (this.id == "header-a-archive") {
            navArchive();
        }
    });
});
document.getElementById("header-a-stats").addEventListener("click", function () {
    navLinks("header-a-stats");
    navStats();
});

// Get date for puzzle fetch
const datedays = Math.floor(new Date().getTime()/86400000)-19955;
console.log(datedays);

// If the date is different OR the user doesn't have the puzzle, progress or client-date cached
if (!window.localStorage.getItem("kpu-client-date") || window.localStorage.getItem("kpu-client-date") != datedays || !window.localStorage.getItem("kpu-puzzle") || !window.localStorage.getItem("kpu-progress")) {
    // Fetch new puzzle, then reset daily progress, then navigate home
    getPuzzle(true, true);
} else {
    // Navigate home
    navLinks("header-a-home");
    navHome();
}

// Update the date
window.localStorage.setItem("kpu-client-date", `${datedays}`);