// Puzzle generating algorithm
class Grid {
    constructor (size, newsq="b") {
        // Create a blank grid of black squares
        this.width = size;
        this.grid = [];
        for (let i=0; i<size; i++) {
            let row = [];
            for (let j=0; j<size; j++) {
                row.push(newsq);
            }
            this.grid.push(row);
        }
    }
    coded() {
        let txt = "";
        for (let i=0; i<this.width; i++) {
            if (i != 0) {txt += "-"}
            for (let j=0; j<this.width; j++) {
                txt += this.grid[i][j];
            }
        }
        return txt;
    }
    setSquare(x, y, newsq) {
        this.grid[y][x] = newsq;
    }
    getSquare(x, y) {
        return this.grid[y][x];
    }
}

// Helper functions
function random(n, prev) {
    let next = 4*prev*(1-prev); // Von Neumann's chaotic pseudorandom generator
    let result = Math.floor(prev*n);
    return [result, next];
}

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

function knightMoves(x, y) {
    return [
        [x+2, y+1],
        [x+1, y+2],
        [x-1, y+2],
        [x-2, y+1], // Valid knight move coords from [x, y]
        [x-2, y-1], // There's a similar function in main.js for
        [x-1, y-2], // checking a move is valid
        [x+1, y-2],
        [x+2, y-1],
    ]
}

function onBoard(x, y, width) {
    return (x>=0 && y>=0 && x<width && y<width);
}

// Recursive route making (tail recursion)
function route(x, y, width, movesleft, randomKey, movesalready=[]) {
    let newRandomKey = randomKey;

    // Set the start position as a previous move to avoid going back to it
    if (movesalready.length == 0) {
        movesalready = [[x, y]];
    }

    // Generate possible moves from position
    let possibleMoves = knightMoves(x, y);

    // If the route making has finished successfully (base case)
    if (movesleft <= 0) {
        return [movesalready, true];
    }

    // Moves must not go off the board
    possibleMoves = possibleMoves.filter((move) => onBoard(move[0], move[1], width));

    // Moves must certainly not go backwards
    // Only use move if there are no previous moves equal to it
    possibleMoves = possibleMoves.filter((move) => !movesalready.some((alreadymove) => equalArray(alreadymove, move)));

    // Moves must not be a move away from any previous squares
    possibleMoves = possibleMoves.filter((move) => {
        // Go through all previous moves
        for (let i=0; i<movesalready.length-1; i++) {
            // The -1 is there because the immediately previous move should be ignored
            let [alreadyx, alreadyy] = movesalready[i];
            // If a previous move has some branch move that goes to the currently considered move
            if (knightMoves(alreadyx, alreadyy).some((branchmove) => equalArray(branchmove, move))) {
                // Remove that considered possible move
                return false;
            }
        }
        // No branch shortcuts detected, the current move is good to go!
        return true;
    })

    // Shuffle possible moves to try random ones first
    let newPossibleMoves = [];
    let originalLength = possibleMoves.length;
    for (let i=0; i<originalLength; i++) {
        let r;
        [r, newRandomKey] = random(possibleMoves.length, newRandomKey);
        newPossibleMoves.push(possibleMoves[r]);
        possibleMoves.splice(r, 1);
    }
    possibleMoves = newPossibleMoves;

    // Loop through all possible moves (could have used filter)
    let solutionfound = [];
    let issolutionfound = false;
    for (let move of possibleMoves) {
        // Append each possible move temporarily to movesalready
        let [newx, newy] = move;
        let newmovesalready = structuredClone(movesalready);
        newmovesalready.push(move);

        // See if the move works
        let [solution, success] = route(newx, newy, width, movesleft-1, newRandomKey, newmovesalready);
        let newsolution = structuredClone(solution);

        // If it works, then store the solution
        if (success) {
            solutionfound = newsolution;
            issolutionfound = true;
            break; // This is important for efficiency - stop looking for other good solutions
        }
    }
    if (issolutionfound) {
        return [solutionfound, true];
    } else {
        return [[], false];
    }
}

function divertSquares(squareGrid) {
    let squares = squareGrid;
    const width = squares.width;
    for (let i=0; i<width; i++) {
        for (let j=0; j<width; j++) {
            let neighbourMoveCount = 0;
            let neighbours = knightMoves(j, i);
            for (let neighbour of neighbours) {
                let [nx, ny] = neighbour;
                if (onBoard(nx, ny, width) && squares.getSquare(nx, ny) != "b") {
                    neighbourMoveCount++;
                }
            }
            if (neighbourMoveCount <= 1) {
                squares.setSquare(j, i, "w");
            }
        }
    }
    return squares;
}

// Main puzzle generating call
function puzzleGenerate(width, randomKey, moves) {
    let newRandomKey = randomKey;

    // Start with grid of filled squares
    let squares = new Grid(width);

    // Choose random start position
    let x, y;
    [x, newRandomKey] = random(width, newRandomKey);
    [y, newRandomKey] = random(width, newRandomKey);

    // Recursively choose route
    let [solution, success] = route(x, y, width, moves, newRandomKey);

    // Put white squares on the grid
    for (let coord of solution) {
        let [cx, cy] = coord;
        squares.setSquare(cx, cy, "w");
    }

    if (!success) {
        console.log("COULDN'T GENERATE!");
    }

    // Add in extra blank squares for more diversions
    divertSquares(squares);

    // Put finish square on the grid
    let [lastx, lasty] = solution[solution.length-1]
    squares.setSquare(lastx, lasty, "f");

    return {
        squares: squares.coded(),
        solution: solution,
        start: solution[0],
        finish: solution[solution.length-1],
    }
}
// End of puzzle generating algorithm

// Database of puzzles
const customPuzzles = {
    857: {
        name: "Queen Puzzle",
        description: "A bit of Christmas fun! Try and get to the finish in as few queen moves as possible...",
        width: 8,
        squares: "wbbwwwww-wwwwbbwb-wbwwbwww-wbbbbwbb-bbwbwbww-fwwbwwww-wbwwwbww-wwwbwbww",
        solution: [[2, 1], [3, 0], [6, 0], [6, 2], [4, 4], [4, 7], [2, 5], [0, 5]],
        start: [2, 1],
        finish: [0, 5],
        variant: "queen-puzzle",
    }
}
// Database of puzzles
const customGrandmasters = {
    
}

// Use required libraries
const express = require("express");
const path = require("path");
const crypto = require("crypto");
const helmet = require("helmet");
const { nextTick } = require("process");
const { readFile, writeFile } = require("fs/promises");
const app = express();
const PORT = process.env.PORT || 3000;

// Set up view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Nonce setup
app.use((req, res, next) => {
    res.locals.cspNonce = crypto.randomBytes(16).toString("base64");
    next();
})

app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: [
                "'self'",
                (req, res) => `'nonce-${res.locals.cspNonce}'`
            ],
            styleSrc: [
                "'self'",
                "https://fonts.googleapis.com"
            ],
            fontSrc: [
                "'self'",
                "https://fonts.gstatic.com"
            ],
        }
    }
}))

// Routes
app.get("/", (req, res) => {
    res.render("index", {
        title: "The Knight Puzzle"
    });
})

app.get("/webstats", (req, res) => {
    res.render("webstats", {
        title: "Website Stats - The Knight Puzzle"
    });
})

app.post("/puzzles", (req, res) => {
    // Validation needed!

    const reqbody = req.body; // Fetch auto-converts string to JSON.
    const randomConstant = 17.278436; // It'll take around 10 000 000 puzzles for one to repeat
    let randomKey = ((reqbody.puzzlenumber**2)%randomConstant)/randomConstant;
    if (reqbody.puzzletype == "grandmaster") {
        if (reqbody.puzzlenumber in customGrandmasters) {
            let customPuzzle = customGrandmasters[reqbody.puzzlenumber];
            res.status(200).json({
                name: customPuzzle.name,
                description: customPuzzle.description,
                width: customPuzzle.width,
                squares: customPuzzle.squares,
                start: customPuzzle.start,
                finish: customPuzzle.finish,
                solution: customPuzzle.solution,
                variant: customPuzzle.variant,
            })
            return;
        }
        let puzzle = puzzleGenerate(12, randomKey, 15);
        res.status(200).json({
            name: `Grandmaster #${reqbody.puzzlenumber}`,
            description: null,
            width: 12,
            squares: puzzle.squares,
            start: puzzle.start,
            finish: puzzle.finish,
            solution: puzzle.solution,
            variant: "knight-puzzle",
        })
    } else {
        if (reqbody.puzzlenumber in customPuzzles) {
            let customPuzzle = customPuzzles[reqbody.puzzlenumber];
            res.status(200).json({
                name: customPuzzle.name,
                description: customPuzzle.description,
                width: customPuzzle.width,
                squares: customPuzzle.squares,
                start: customPuzzle.start,
                finish: customPuzzle.finish,
                solution: customPuzzle.solution,
                variant: customPuzzle.variant,
            })
            return;
        }
        let puzzle = puzzleGenerate(8, randomKey, 15);
        res.status(200).json({
            name: `Puzzle #${reqbody.puzzlenumber}`,
            description: null,
            width: 8,
            squares: puzzle.squares,
            start: puzzle.start,
            finish: puzzle.finish,
            solution: puzzle.solution,
            variant: "knight-puzzle",
        })
    }
})

app.post("/uid", (req, res) => {
    res.json({uid: crypto.randomUUID()});
})

app.post("/stats", async (req, res) => {
    const path = "autostats.json";
    // Load data
    let data;
    try {
        const read = await readFile(path, "utf8");
        data = JSON.parse(read);
        res.json(data);
    } catch (error) {
        console.log("Error reading file: "+error);
    }
})

app.post("/beep", async (req, res) => {
    const path = "autostats.json";
    // Load data
    let data;
    try {
        const read = await readFile(path, "utf8");
        data = JSON.parse(read);
    } catch (error) {
        console.log("Error reading file: "+error);
    }

    // Create empty fields for today
    // Fields must already exist in JSON file
    const fields = ["done-perfect", "done"];
    for (let field of fields) {
        if (!(String(req.body.date) in data[field])) {
            data[field][String(req.body.date)] = [];
        }
    }

    // Increment stats
    let todaysField = data[req.body.status][String(req.body.date)];
    if (!todaysField.includes(req.body.uid)) {
        todaysField.push(req.body.uid);
    }
    data[req.body.status][String(req.body.date)] = todaysField;

    // Save data
    try {
        const write = JSON.stringify(data, null, 4);
        // Format in 4-space indentation for readability
        await writeFile(path, write, "utf8");
    } catch (error) {
        console.log("Error writing file: "+error);
    }

    res.json({});
})

app.use((req, res) => {
    res.status(404).render("notfound", {
        title: "404 - Knight Puzzle"
    });
})

app.listen(PORT, () => {
    console.log(`Hello! Server listening at port ${PORT}`)
})