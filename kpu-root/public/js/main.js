
// Update page content on different tabs
function navHome() {
    document.getElementById("main").innerHTML = `
        <h2>Challenge your mind with The Knight Puzzle.</h2>
        <p>A daily puzzle game based on the chess knight.</p>
        <button id="nav-home-learn">Get Started</button>`;
    document.getElementById("nav-home-learn").addEventListener("click", function () {
        navLearn();
        navLinks("header-a-learn");
    })
    
}

function navLearn() {
    document.getElementById("main").innerHTML = `
        <div class="grid">
            <div>
                <div class="square"></div>
                <div class="square"></div>
            </div>
            <div>
                <div class="square"></div>
                <div class="square"></div>
            </div>
        </div>
        <h2>How to play</h2>
        <p>Charge the knight piece across the board to the finish square by moving like a chess knight (L-shaped jumps).</p>
        <p>You can only land on white squares — plan your path carefully!</p>
        <p>A new puzzle unlocks every day. Today's challenge requires at least <strong id="moves">?</strong> moves to solve.</p>
        <p>There is only one unique solution — can you find the perfect route?</p>
        <button id="nav-learn-puzzle">Play</button>`;
    // Code to update move numbers and add event listener to button
}

function navPuzzle() {
    document.getElementById("main").innerHTML = `
        <div class="grid" id="grid"></div>`;
    let inner = "";
    let puzzle = JSON.parse(window.localStorage.getItem("kpu-puzzle"));
    for (let i = 0; i < puzzle.width; i++) {
        inner += "<div>"; // Without end tag
        for (let j = 0; j < puzzle.width; j++) {
            inner += "<div class='square'></div>"
        }
        inner += "</div>"; // End tag
    }
    document.getElementById("grid").innerHTML = inner;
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
        }
    });
});

navLinks("header-a-home");
navHome();

fetch("/puzzles", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    data: {
        puzzlenumber: 201,
    }
})
.then(response => response.json())
.then(response => {
    // Load puzzle into local storage for later
    window.localStorage.setItem("kpu-puzzle", JSON.stringify(response));
})
.catch(error => {
    console.error("Error fetching puzzle: ", error);
})