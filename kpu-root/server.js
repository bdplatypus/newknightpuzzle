// Puzzle generating algorithm
function puzzleGenerate(width, randomKey, moves) {
    return {
        squares: "bwwwwwwb-wwwwwwww-wwwwwwww-wwwbbwww-wwwbbwww-wwwwfwww-wwwwwwww-bwwwwwwb",
        solution: [[3, 1], [2, 2]],
        start: [2, 3],
        finish: [4, 5],
    }
}

// Use required libraries
const express = require("express");
const path = require("path");
const crypto = require("crypto");
const helmet = require("helmet");
const { nextTick } = require("process");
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

app.post("/puzzles", (req, res) => {
    // Validation needed!

    const reqbody = req.body; // Fetch auto-converts string to JSON.
    if (reqbody.puzzletype == "grandmaster") {
        let puzzle = puzzleGenerate(12, 7.9783908, 15);
        res.status(200).json({
            width: 12,
            squares: puzzle.squares,
            start: puzzle.start,
            finish: puzzle.finish,
            solution: puzzle.solution,
            variant: "knight-puzzle",
        })
    } else {
        let puzzle = puzzleGenerate(8, 7.9783908, 15);
        res.status(200).json({
            width: 8,
            squares: puzzle.squares,
            start: puzzle.start,
            finish: puzzle.finish,
            solution: puzzle.solution,
            variant: "knight-puzzle",
        })
    }
    
})

app.use((req, res) => {
    res.status(404).render("notfound", {
        title: "404 - Knight Puzzle"
    });
})

app.listen(PORT, () => {
    console.log(`Hello! Server listening at port ${PORT}`)
})