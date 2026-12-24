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

// Home page feedback
const messages = {
    "first-time": function() {
        document.getElementById("main").innerHTML = `
        <h2>Challenge your mind with The Knight Puzzle</h2>
        <p>A daily puzzle game based on the chess knight.</p>
        <button id="nav-home-learn">Get Started</button>`;
        document.getElementById("nav-home-learn").addEventListener("click", function () {
            navLearn();
            navLinks("header-a-learn");
        })
    },
    "came-back": function() {
        document.getElementById("main").innerHTML = `
        <h2>Hi puzzler</h2>
        <p>Ready for today's challenge?</p>
        <button id="nav-home-puzzle">Play</button>`;
        document.getElementById("nav-home-puzzle").addEventListener("click", function () {
            navPuzzle();
            navLinks("header-a-puzzle");
        })
    },
    "daily-in-progress": function() {
        document.getElementById("main").innerHTML = `
        <h2>Keep going</h2>
        <p>You're nearly there with the daily puzzle.</p>
        <button id="nav-home-puzzle">Continue</button>`;
        document.getElementById("nav-home-puzzle").addEventListener("click", function () {
            navPuzzle();
            navLinks("header-a-puzzle");
        })
    },
    "daily-done": function(puzzle, progress) {
        document.getElementById("main").innerHTML = `
        <h2>Congrats</h2>
        <p>You completed the daily puzzle in ${progress.length-1} moves! You could have done it in ${puzzle.solution.length-1}.</p>
        <p>Try the Grandmaster puzzle to get a single-use Streak Freeze.</p>
        <button id="nav-home-puzzle">Review puzzle</button>
        <button id="nav-home-grandmaster">Grandmaster</button>`;
        document.getElementById("nav-home-puzzle").addEventListener("click", function () {
            navPuzzle();
            navLinks("header-a-puzzle");
        })
        document.getElementById("nav-home-grandmaster").addEventListener("click", function () {
            navGrandmaster();
            navLinks("header-a-grandmaster");
        })
    },
    "daily-done-perfect": function() {
        document.getElementById("main").innerHTML = `
        <h2>Congrats</h2>
        <p>You completed the daily puzzle in the optimal number of moves!</p>
        <p>Try the Grandmaster puzzle to get a single-use Streak Freeze.</p>
        <button id="nav-home-puzzle">Review puzzle</button>
        <button id="nav-home-grandmaster">Grandmaster</button>`;
        document.getElementById("nav-home-puzzle").addEventListener("click", function () {
            navPuzzle();
            navLinks("header-a-puzzle");
        })
        document.getElementById("nav-home-grandmaster").addEventListener("click", function () {
            navGrandmaster();
            navLinks("header-a-grandmaster");
        })
    },
    "grandmaster-in-progress": function() {
        document.getElementById("main").innerHTML = `
        <h2>Congrats</h2>
        <p>You completed the daily puzzle!</p>
        <p>Keep trying the Grandmaster for a streak freeze.</p>
        <button id="nav-home-puzzle">Review puzzle</button>
        <button id="nav-home-grandmaster">Grandmaster</button>`;
        document.getElementById("nav-home-puzzle").addEventListener("click", function () {
            navPuzzle();
            navLinks("header-a-puzzle");
        })
        document.getElementById("nav-home-grandmaster").addEventListener("click", function () {
            navGrandmaster();
            navLinks("header-a-grandmaster");
        })
    },
    "grandmaster-done": function(grandpuzzle, grandprogress) {
        document.getElementById("main").innerHTML = `
        <h2>Congrats</h2>
        <p>You completed the grandmaster puzzle in ${grandprogress.length-1} moves! You could have done it in ${grandpuzzle.solution.length-1}.</p>
        <p>You now have a streak freeze.</p>
        <button id="nav-home-grandmaster">Review grandmaster</button>
        <button id="nav-home-stats">View stats</button>`;
        document.getElementById("nav-home-grandmaster").addEventListener("click", function () {
            navGrandmaster();
            navLinks("header-a-grandmaster");
        })
        document.getElementById("nav-home-stats").addEventListener("click", function () {
            navStats();
            navLinks("header-a-stats");
        })
    },
    "grandmaster-done-perfect": function() {
        document.getElementById("main").innerHTML = `
        <h2>You're a Grandmaster!</h2>
        <p>You completed the grandmaster puzzle in the optimal number of moves!</p>
        <p>You now have a streak freeze.</p>
        <button id="nav-home-grandmaster">Review grandmaster</button>
        <button id="nav-home-stats">View stats</button>`;
        document.getElementById("nav-home-grandmaster").addEventListener("click", function () {
            navGrandmaster();
            navLinks("header-a-grandmaster");
        })
        document.getElementById("nav-home-stats").addEventListener("click", function () {
            navStats();
            navLinks("header-a-stats");
        })
    },
    "christmas": function() {
        document.getElementById("main").innerHTML = `
        <h2>Merry Christmas!</h2>
        <p>Today's puzzle is slightly different. In fact, it's not a knight puzzle at all...</p>
        <button id="nav-home-puzzle">Play</button>`;
        document.getElementById("nav-home-puzzle").addEventListener("click", function () {
            navPuzzle();
            navLinks("header-a-puzzle");
        })
    },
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
    let grandPuzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle-grand"));
    let grandProgress = JSON.parse(window.localStorage.getItem("kpu-progress-grand"));
    let stats = JSON.parse(window.localStorage.getItem("kpu-stats"));
    let date = JSON.parse(window.localStorage.getItem("kpu-client-date"));

    let finished = equalArray(progress[progress.length - 1], puzzle.finish);
    let started = progress.length > 1;
    let grandFinished = equalArray(grandProgress[grandProgress.length - 1], grandPuzzle.finish);
    let grandStarted = grandProgress.length > 1;
    let firstTime = stats.totalgames == 0;
    let christmas = date == 857;

    if (!started) {
        if (christmas) {
            messages["christmas"]();
        } else if (firstTime) {
            messages["first-time"]();
        } else {
            messages["came-back"]();
        }
    } else if (!finished) {
        messages["daily-in-progress"]();
    } else if (!grandStarted) {
        if (progress.length <= puzzle.solution.length) { // Perfect puzzle
            messages["daily-done-perfect"]();
        } else {
            messages["daily-done"](puzzle, progress);
        }
    } else if (!grandFinished) {
        messages["grandmaster-in-progress"]();
    } else {
        if (grandProgress.length <= grandPuzzle.solution.length) { // Perfect puzzle
            messages["grandmaster-done-perfect"]();
        } else {
            messages["grandmaster-done"](grandPuzzle, grandProgress);
        }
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

function navStats() {
    if (!window.localStorage.getItem("kpu-stats")) {
        alertBox(
            "Error",
            "We couldn't find your stats. Try reloading.",
            [["Reload", function(){window.location.reload()}]]
        )
    }
    let stats = JSON.parse(window.localStorage.getItem("kpu-stats"));
    let date = Number(window.localStorage.getItem("kpu-client-date"));
    let settings = JSON.parse(window.localStorage.getItem("kpu-settings"));

    document.getElementById("main").innerHTML = `
    <h2>Daily puzzle stats</h2>
    <div class="division-h">
        <div class="bold-box">
            <h2 class="bold">${stats.streak}</h2>
            <small>Current Streak</small>
        </div>
        <div class="bold-box">
            <h2 class="bold">${stats.maxstreak}</h2>
            <small>Record Streak</small>
        </div>
        <div class="bold-box">
            <h2 class="bold">${stats.perfectgames}</h2>
            <small>Perfect Games</small>
        </div>
        <div class="bold-box">
            <h2 class="bold">${stats.totalgames}</h2>
            <small>Total Games</small>
        </div>
    </div>
    <div id="week-view" class="division-h"></div>
    <p id="streak-freeze"></p>

    <h2>Settings</h2>
    <label class="setting">
        <div class="checkbox">
            <input id="set-dm" type="checkbox" ${settings.darkmode ? "checked" : ""}>
            <div class="checkbox-display"></div>
        </div>
        <p>Dark Mode</p>
    </label>

    <h2>Privacy</h2>
    <p>KnightPuzzle uses anonymous cookies to remember your game progress and analyse how many individuals complete each daily puzzle.</p>
    <button id="delete-cookies" class="inline">Delete all progress and exit</button>
    <button id="glitch" class="inline">Glitch</button>
    `;

    // Update week view
    const weekConstant = 1; // Adjusts day of week for the remainder calculation
    let dayOfWeek = (date+weekConstant)%7;
    let weekStart = date-dayOfWeek; // Monday
    let weekView = document.getElementById("week-view");
    const dayLabels = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
    for (let i=0; i<7; i++) {
        let dayView = document.createElement("div");
        if (stats.gamedates.includes(weekStart+i)) {
            dayView.className = "bold-circle done";
        } else if (stats.freezedates.includes(weekStart+i)) {
            dayView.className = "bold-circle freeze";
        } else if (weekStart+i == date) {
            dayView.className = "bold-circle red-empty";
        } else {
            dayView.className = "bold-circle empty";
        }
        dayView.innerText = dayLabels[i];
        weekView.appendChild(dayView);
    }
    document.getElementById("streak-freeze").innerText = stats.streakfreeze? 
        "You have 1/1 streak freezes." :
        "You have 0/1 streak freezes."

    // Update settings
    document.getElementById("set-dm").addEventListener("change", function() {
        let settings = JSON.parse(window.localStorage.getItem("kpu-settings"));
        settings.darkmode = !settings.darkmode;
        window.localStorage.setItem("kpu-settings", JSON.stringify(settings));
        applySettings();
    })

    // Cookies
    document.getElementById("delete-cookies").addEventListener("click", function () {
        alertBox(
            "Delete progress",
            "Are you sure you want to delete all KnightPuzzle cookies? This action is irreversible!",
            [["Cancel", function() {null}], ["Delete", function() {
                const cookies = ["kpu-client-date", "kpu-stats", "kpu-settings", "kpu-puzzle", "kpu-progress", "kpu-puzzle-grand", "kpu-progress-grand", "tough_kpu-progress", "kpu-uid", "kpu-uid-v2", "kpu-uid-v3", "kpu-uid-v4", "kpu-uid-v5"];
                for (let cookie of cookies) {
                    window.localStorage.removeItem(cookie);
                }
                window.close();
            }]]
        )
    })
    document.getElementById("glitch").addEventListener("click", function () {
        alertBox(
            "Delete progress",
            "Are you sure you want to baa!",
            [["Cancel", function() {null}], ["OK", function() {
                let arr = [];
                for (let i=855; i>805; i--) {
                    arr.push(i);
                }
                window.localStorage.setItem("kpu-stats", JSON.stringify({
                    "streak":50,
                    "streakdate":855,
                    "maxstreak":50,
                    "perfectgames":356,
                    "totalgames":551,
                    "gamedates":arr,
                    "streakfreeze":false,
                    "freezedates":[],
                }))
            }]]
        )
    })
}

function navArchiveSpecific(puzzlenumber) {
    document.getElementById("main").innerHTML = `
    <h2>Puzzle #${puzzlenumber}</h2>
    <p>Puzzle not available.</p>`;
}

function navArchive(expand=false) {
    document.getElementById("main").innerHTML = `
    <h2>Puzzle archive</h2>
    <p>The Archive will be available soon.</p>
    <div id="puzzles" class="section"></div>`;
    let date = Number(window.localStorage.getItem("kpu-client-date"));
    let puzzles = document.getElementById("puzzles");
    let stats = JSON.parse(window.localStorage.getItem("kpu-stats"));
    let currentRow = document.createElement("div");
    const weekConstant = 1;
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let weekUsed = true;
    let currentMonth = [0, 1970];
    let dayOfWeek;
    for (let i=0; i<date; i++) {
        let n = i+1;
        dayOfWeek = (n+weekConstant)%7;

        let boldCircle = document.createElement("div");
        boldCircle.className = 
            stats.gamedates.includes(n) ? "bold-circle done" :
            stats.freezedates.includes(n) ? "bold-circle freeze" :
            "bold-circle empty";
        if (!boldCircle.classList.contains("empty")) {
            // Not empty
            weekUsed = true;
        }
        boldCircle.style.cursor = "pointer";
        boldCircle.addEventListener("click", function() {
            navArchiveSpecific(n);
        })
        
        let nDate = new Date((n+19955)*86400000);
        boldCircle.innerHTML = `${nDate.getDate()}`;
        if (dayOfWeek == 0) {

            // If it's a Monday, start a new row
            currentRow.className = "division-h";
            if (weekUsed || expand) {
                // If a week is used
                let newMonth = [nDate.getMonth(), nDate.getFullYear()]; // Month (and year)
                if (!equalArray(currentMonth, newMonth)) {
                    // If there's a new month, put a heading up for the month.
                    currentMonth = newMonth;
                    let heading = document.createElement("h2");
                    heading.innerText = `${monthNames[newMonth[0]]} ${newMonth[1]}`;
                    puzzles.appendChild(heading);
                }

                // Show the row
                puzzles.appendChild(currentRow);
            } else if (puzzles.lastElementChild.tagName != "HR") {
                // If week not used, add a button underneath (no duplicates)
                let p = document.createElement("p"); let hr1 = document.createElement("hr"); let hr2 = document.createElement("hr");

                p.innerHTML = `Skipped puzzles. <button class="inline show-more">Show more</button>`;

                puzzles.appendChild(hr1);puzzles.appendChild(p);puzzles.appendChild(hr2);
            }
            currentRow = document.createElement("div");
            weekUsed = false;
        }
        currentRow.appendChild(boldCircle);
    }

    // Final row
    for (let i=dayOfWeek+1; i<7; i++) {
        let boldCircle = document.createElement("div");
        boldCircle.className = "bold-circle empty";
        currentRow.appendChild(boldCircle);
    }
    currentRow.className = "division-h";
    puzzles.appendChild(currentRow); // Final row

    // Show more buttons
    document.querySelectorAll(".show-more").forEach((elem) => {
        elem.addEventListener("click", function () {
            navArchive(expand=true);
        })
    })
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
        <h2>${puzzle.name}</h2>

        ${puzzle.description ? `<small>${puzzle.description}</small>` : ""}
        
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

        // Show solution first
        for (let square of puzzle.solution) {
            x = square[0];
            y = square[1];
            document.getElementById(`square-${y}-${x}`).className = "square corrected";
        }

        // Now show player's moves
        let i = 0;
        let len = progress.length;
        let alreadyProgress = [];
        for (let square of progress) {
            x = square[0];
            y = square[1];
            if (i == 0) { // If the start square
                if (puzzle.variant == "knight-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player knight";
                } else if (puzzle.variant == "queen-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player queen";
                }
            } else if (i == len-1) { // If the finish square
                document.getElementById(`square-${y}-${x}`).className = "square finish";
            } else if (puzzle.solution.some((item) => equalArray(item, square))) { // If a correct square
                if (equalArray(square, puzzle.start) || equalArray(square, puzzle.finish)) {
                    // Don't touch the start or finish square
                } else if (alreadyProgress.some((item) => equalArray(item, square))) {
                    // If the player went back
                    document.getElementById(`square-${y}-${x}`).className = "square amber";
                } else {
                    // Correct, didn't go back
                    document.getElementById(`square-${y}-${x}`).className = "square correct";
                }
            } else {
                document.getElementById(`square-${y}-${x}`).className = "square incorrect";
            }
            i++;
            alreadyProgress.push(square);
        }
    } else {
        // Play mode
        let i = 0;
        let len = progress.length;
        for (let square of progress) {
            x = square[0];
            y = square[1];
            if (i == 0 && !equalArray(square, progress[progress.length-1])) { // Make sure knight isn't on the start square before putting it down
                if (puzzle.variant == "knight-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square start knight";
                } else if (puzzle.variant == "queen-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square start queen";
                }
            } else if (i < len-1) {
                document.getElementById(`square-${y}-${x}`).className = "square dot";
            } else {
                if (puzzle.variant == "knight-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player knight";
                } else if (puzzle.variant == "queen-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player queen";
                }
            }
            i++;
        }

        // Reset button
        let bar = document.createElement("div");
        bar.className = "division-h";
        bar.innerHTML = `<p>${progress.length-1}/${puzzle.solution.length-1} moves &middot; <button class="inline" id="puzzle-reset">Reset</button></p>`;
        document.getElementById("main").appendChild(bar);
        document.getElementById("puzzle-reset").addEventListener("click", function() {
            alertBox("Reset", "Are you sure you want to reset your puzzle progress?", [["Cancel", function() {null}], ["OK", function() {
                resetPuzzleProgress();
                navPuzzle();
            }]])
        });
    }
}

function navGrandmaster() {
    // Check for cache gaps
    if (!window.localStorage.getItem("kpu-puzzle-grand") || !window.localStorage.getItem("kpu-progress-grand")) {
        alertBox(
            "Error",
            "Oops, your puzzle suddenly disappeared from the browser's memory. Try reloading the page.",
            [["Reload", function(){window.location.reload()}]]
        )
    }

    // If player hasn't completed the daily puzzle first:
    let dailypuzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    let dailyprogress = JSON.parse(window.localStorage.getItem("kpu-progress"));

    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle-grand"));
    let progress = JSON.parse(window.localStorage.getItem("kpu-progress-grand"));

    if (!equalArray(dailypuzzle.finish, dailyprogress[dailyprogress.length-1])) {
        document.getElementById("main").innerHTML = `
        <h2>${puzzle.name}</h2>
        
        <p>Complete the Daily puzzle to unlock the Grandmaster puzzle.</p>`;
        return;
    }
    
    // The rest of this function is just copied from navPuzzle(). Enjoy!
    document.getElementById("main").innerHTML = `
        <h2>${puzzle.name}</h2>

        ${puzzle.description ? `<small>${puzzle.description}</small>` : ""}
        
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
                    clickGridGrandmaster(j, i); // This line was changed to a new function call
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

        // Show solution first
        for (let square of puzzle.solution) {
            x = square[0];
            y = square[1];
            document.getElementById(`square-${y}-${x}`).className = "square corrected";
        }

        // Now show player's moves
        let i = 0;
        let alreadyProgress = [];
        let len = progress.length;
        for (let square of progress) {
            x = square[0];
            y = square[1];
            if (i == 0) { // If the start square
                if (puzzle.variant == "knight-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player knight";
                } else if (puzzle.variant == "queen-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player queen";
                }
            } else if (i == len-1) { // If the finish square
                document.getElementById(`square-${y}-${x}`).className = "square finish";
            } else if (puzzle.solution.some((item) => equalArray(item, square))) { // If a correct square
                if (alreadyProgress.some((item) => equalArray(item, square))) {
                    // If the player went back
                    document.getElementById(`square-${y}-${x}`).className = "square amber";
                } else {
                    // Correct, didn't go back
                    document.getElementById(`square-${y}-${x}`).className = "square correct";
                }
            } else {
                document.getElementById(`square-${y}-${x}`).className = "square incorrect";
            }
            i++;
            alreadyProgress.push(square);
        }
    } else {
        // Play mode
        let i = 0;
        let len = progress.length;
        for (let square of progress) {
            x = square[0];
            y = square[1];
            if (i == 0 && !equalArray(square, progress[progress.length-1])) { // Make sure knight isn't on the start square before putting it down
                if (puzzle.variant == "knight-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square start knight";
                } else if (puzzle.variant == "queen-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square start queen";
                }
            } else if (i < len-1) {
                document.getElementById(`square-${y}-${x}`).className = "square dot";
            } else {
                if (puzzle.variant == "knight-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player knight";
                } else if (puzzle.variant == "queen-puzzle") {
                    document.getElementById(`square-${y}-${x}`).className = "square player queen";
                }
            }
            i++;
        }

        // Reset button
        let bar = document.createElement("div");
        bar.className = "division-h";
        bar.innerHTML = `<p>${progress.length-1}/${puzzle.solution.length-1} moves &middot; <button class="inline" id="puzzle-reset">Reset</button></p>`;
        document.getElementById("main").appendChild(bar);
        document.getElementById("puzzle-reset").addEventListener("click", function() {
            alertBox("Reset", "Are you sure you want to reset your puzzle progress?", [["Cancel", function() {null}], ["OK", function() {
                resetGrandmasterProgress();
                navGrandmaster();
            }]])
        });
    }
}

// Apply user's settings to the screen
function applySettings() {
    let settings = JSON.parse(window.localStorage.getItem("kpu-settings"));
    if (settings.darkmode) {
        document.body.className = "dark";
    } else {
        document.body.className = "";
    }
}

// Stats/streak
function updateStats(finished=false, perfectGame=false) {
    if (!window.localStorage.getItem("kpu-stats")) {
        alertBox(
            "Error",
            "We couldn't find your stats. Try reloading.",
            [["Reload", function(){window.location.reload()}]]
        )
    }
    let stats = JSON.parse(window.localStorage.getItem("kpu-stats"));
    const date = Number(window.localStorage.getItem("kpu-client-date"));
    // Streak
    if (finished) {
        // Finished puzzle
        stats.gamedates.push(date); // Add to list of completed puzzles

        if (stats.streakdate == date) {
        } else if (stats.streakdate == date-1) {
            // Increase streak
            stats.streak++;
            stats.streakdate = date;
        } else if (stats.streakfreeze && stats.streakdate == date-2) {
            // Increase streak
            stats.streak++;
            stats.streakdate = date;
            stats.streakfreeze = false;
            stats.freezedates.push(date-1);
        } else {
            // Reset streak
            stats.streak = 1;
            stats.streakdate = date;
        }
        stats.maxstreak = stats.maxstreak<stats.streak ? stats.streak : stats.maxstreak;
    } else {
        // Unfinished puzzle
        if (stats.streakdate == date) {
        } else if (stats.streakdate == date-1) {
        } else if (stats.streakfreeze && stats.streakdate == date-2) {
        } else {
            // Reset streak
            stats.streak = 0;
        }
    }

    // Total games
    if (finished) {
        stats.totalgames++;
        if (perfectGame) {
            stats.perfectgames++;
        }
    }
    window.localStorage.setItem("kpu-stats", JSON.stringify(stats));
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

function moveQueenOK(dx, dy) {
    const origin00 = [0, 0];
    return (dx==0 || dy==0 || dx==dy || dx==-dy) && !equalArray([dx, dy], origin00);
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
    let valid = true;
    if (puzzle.variant == "knight-puzzle") {
        valid = moveKnightOK(dx, dy) && allowedSquares.includes(squareMovingTo)
    } else if (puzzle.variant == "queen-puzzle") {
        valid = moveQueenOK(dx, dy) && allowedSquares.includes(squareMovingTo)
    }
    if (!valid) {
        alertBox(
            "Invalid Move",
            "",
            [["OK", function(){null}]]
        )
        return;
    }

    // Change localstorage
    progress.push([x, y]);
    window.localStorage.setItem("kpu-progress", JSON.stringify(progress));

    let perfectGame = progress.length == puzzle.solution.length;

    // Update screen
    if (squareMovingTo == "f") {
        navHome(); // Finished puzzle
        navLinks("header-a-home");
        updateStats(finished=true, perfectGame);
        if (perfectGame) {
            beepServer(["done-perfect", "done"]);
        } else {
            beepServer(["done"]);
        }
    } else {
        navPuzzle(); // Update puzzle
    }
}

function clickGridGrandmaster(x, y) {
    // Check for cache gaps
    if (!window.localStorage.getItem("kpu-progress-grand") || !window.localStorage.getItem("kpu-puzzle-grand")) {
        alertBox(
            "Error",
            "Oops, your puzzle suddenly disappeared from the browser's memory. Try reloading the page.",
            [["Reload", function(){window.location.reload()}]]
        )
    }
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle-grand"));
    let progress = JSON.parse(window.localStorage.getItem("kpu-progress-grand"));

    // Validate move - allowed square type AND valid knight move
    let currentPosition = progress[progress.length-1];
    let dx = x-currentPosition[0];
    let dy = y-currentPosition[1];
    let squares = puzzle.squares.split("-");
    const allowedSquares = ["f", "w"];
    let squareMovingTo = squares[y][x];
    let valid = true;
    if (puzzle.variant == "knight-puzzle") {
        valid = moveKnightOK(dx, dy) && allowedSquares.includes(squareMovingTo)
    } else if (puzzle.variant == "queen-puzzle") {
        valid = moveQueenOK(dx, dy) && allowedSquares.includes(squareMovingTo)
    }
    if (!valid) {
        alertBox(
            "Invalid Move",
            "",
            [["OK", function(){null}]]
        )
        return;
    }

    // Change localstorage
    progress.push([x, y]);
    window.localStorage.setItem("kpu-progress-grand", JSON.stringify(progress));

    let perfectGame = progress.length == puzzle.solution.length;

    // Update screen
    if (squareMovingTo == "f") {
        navHome(); // Finished puzzle
        navLinks("header-a-home");

        // Give a streak freeze
        let stats = JSON.parse(window.localStorage.getItem("kpu-stats"));
        stats.streakfreeze = true;
        window.localStorage.setItem("kpu-stats", JSON.stringify(stats));
    } else {
        navGrandmaster(); // Update grandmaster puzzle - this line was changed
    }
}

// Update header tabs
function navLinks(elemId, updateURL=true) {
    document.querySelectorAll(".header>nav>a").forEach((e) => {
        if (e.id != elemId) {
            e.classList.remove("selected");
        } else {
            e.classList.add("selected");
        }
    });
    if (elemId == "header-a-stats") {
        document.getElementById("header-a-stats").classList.add("selected");
    } else {
        document.getElementById("header-a-stats").classList.remove("selected");
    }
    if (updateURL) {
        const url = new URL(window.location.href);
        url.searchParams.set("t", elemId.match(/^header-a-(.*)$/)[1]); // Capture group 1: header-a-?
        window.history.pushState({}, "", url);
    }

    // Close menu
    document.getElementById("checkbox-menu").checked = false;
}

function navURLPage() {
    // Get initial URL
    const params = new URLSearchParams(window.location.search);
    console.log("navigating to "+params.get("t"));
    // Navigate to page specified by URL parameter
    switch (params.get("t")) {
        case null:
            navLinks("header-a-home", false);
            navHome();
            break;
        case "home":
            navLinks("header-a-home", false);
            navHome();
            break;
        case "learn":
            navLinks("header-a-learn", false);
            navLearn();
            break;
        case "puzzle":
            navLinks("header-a-puzzle", false);
            navPuzzle();
            break;
        case "grandmaster":
            navLinks("header-a-grandmaster", false);
            navGrandmaster();
            break;
        case "archive":
            navLinks("header-a-archive", false);
            navArchive();
            break;
        case "stats":
            navLinks("header-a-stats", false);
            navStats();
            break;
    }
}

// Fetching daily puzzle
function getPuzzle(resetDailyProgress=false, navigateToPage=false) {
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
        // After fetching puzzle:
        // Store puzzle
        window.localStorage.setItem("kpu-puzzle", JSON.stringify(response));

        // Reset progress if needed
        if (resetDailyProgress) {
            resetPuzzleProgress();
            // This also initialises the puzzle progress in the local storage
            // This needs to happen before the home page is updated
        }

        // Fetch grandmaster
        fetch("/puzzles", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ // Fetch auto-converts string to JSON.
                puzzlenumber: datedays,
                puzzletype: "grandmaster",
            }),
        })
        .then(response => response.json())
        .then(response => {
            // Then store grandmaster
            window.localStorage.setItem("kpu-puzzle-grand", JSON.stringify(response));
        })
        .then(response => {
            // Then reset progress as needed
            if (resetDailyProgress) {
                resetGrandmasterProgress();
                // This also initialises the grandmaster progress in the local storage
            }
        })
        .then(response => {
            // Finally navigate to the correct page
            if (navigateToPage) {
                navURLPage();
            }
        })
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

function beepServer(statusesin) {
    let statuses = structuredClone(statusesin);
    const name = "kpu-uid-v7";
    let status = statuses[statuses.length-1];
    fetch("/beep", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            uid: window.localStorage.getItem(name),
            status: status,
            date: Number(window.localStorage.getItem("kpu-client-date")),
        }),
    })
    .then(response => {
        // Beep all statuses to be sent in sequence
        statuses.pop()
        if (statuses.length != 0) {
            beepServer(statuses);
        }
    })
    .catch(error => {
        console.error("Error notifying server of finished puzzle: ", error);
    })
}

function getUID() {
    const name = "kpu-uid-v7";
    if (window.localStorage.getItem(name)) {
        return; // Don't meddle with UID's already there
    }
    fetch("/uid", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: "{}",
    })
    .then(response => response.json())
    .then(response => {
        window.localStorage.setItem(name, String(response.uid));
    })
    .catch(error => {
        console.error("Error getting a user ID: ", error);
    })
}
// Reset localstorage daily progress
function resetPuzzleProgress() {
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    window.localStorage.setItem("kpu-progress", JSON.stringify([puzzle.start]));
}
function resetGrandmasterProgress() {
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle-grand"));
    window.localStorage.setItem("kpu-progress-grand", JSON.stringify([puzzle.start]));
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
document.getElementById("header-a-icon").addEventListener("click", function () {
    navLinks("header-a-home");
    navHome();
});

// Get date for puzzle fetch
const datedays = Math.floor(new Date().getTime()/86400000)-19955;

// If the puzzler has no stats
if (!window.localStorage.getItem("kpu-stats")) {
    window.localStorage.setItem("kpu-stats", JSON.stringify({
        streak: 0,
        streakdate: 0,
        maxstreak: 0,
        perfectgames: 0,
        totalgames: 0,
        gamedates: [],
        streakfreeze: false,
        freezedates: [],
    }))
}

// Fill in any old or missing stats
let stats = JSON.parse(window.localStorage.getItem("kpu-stats"));
if (!stats.streak) {
    stats.streak = 0;
} if (!stats.maxstreak) {
    stats.maxstreak = 0;
} if (!stats.streakdate) {
    stats.streakdate = 0;
} if (!stats.perfectgames) {
    stats.perfectgames = 0;
} if (!stats.totalgames) {
    stats.totalgames = 0;
} if (!stats.gamedates) {
    // This stat is new!
    // Fill in all the calendar dates of the user's streak
    if (stats.streakdate >= datedays-1) {
        stats.gamedates = [];
        let dateCopy = datedays-1;
        for (let i=0; i<stats.streak; i++) {
            stats.gamedates.push(dateCopy);
            dateCopy--;
        }
    } else {
        stats.gamedates = [];
    }
    stats.streakdate = stats.streakdate-19955;
} if (!stats.streakfreeze) {
    // This stat is new!
    stats.streakfreeze = false;
} if (!stats.freezedates) {
    // This stat is new!
    stats.freezedates = [];
}
window.localStorage.setItem("kpu-stats", JSON.stringify(stats));

// Use the user's settings
if (!window.localStorage.getItem("kpu-settings")) {
    window.localStorage.setItem("kpu-settings", JSON.stringify({
        darkmode: false,
    }))
}
applySettings();

// Update stats
const prevDate = window.localStorage.getItem("kpu-client-date") ? window.localStorage.getItem("kpu-client-date") : -1
window.localStorage.setItem("kpu-client-date", `${datedays}`);
updateStats(finished=false);

// If the date is different OR the user doesn't have the puzzle, progress or client-date cached
if (
    !window.localStorage.getItem("kpu-client-date") ||
    prevDate != datedays ||

    !window.localStorage.getItem("kpu-puzzle") ||
    !window.localStorage.getItem("kpu-puzzle-grand") ||
    !window.localStorage.getItem("kpu-progress") ||
    !window.localStorage.getItem("kpu-progress-grand")
) {
    // Fetch new puzzle, then reset daily progress and navigate to the correct page
    getPuzzle(true, true);
} else {
    // Navigate to the correct page
    navURLPage();
}

navigation.addEventListener("navigatesuccess", function () {
    console.log("navigating");
    navURLPage(); // Ensure the content is updated when the user navigates
})

getUID(); // Get user ID