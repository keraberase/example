const express = require('express');
const app = express();
const port = 3000;

// Middleware - should come BEFORE routes
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));   // serve HTML, CSS, images, etc.
app.use(express.json());              // parse JSON bodies

// Routes
app.get('/greeting', (req, res) => {
    res.send('<h1>Hello, welcome to our course!</h1>');
});
app.get("/greeting/:firstName/:lastName", (req, res) => {
    const firstName = req.params.firstName; // extract the firstName parameter
    const lastName = req.params.lastName; // extract the lastName parameter

    res.send(`<h1>${firstName} ${lastName} has joined our course!</h1>
    <h2>We are glad to have you here ${firstName}</h2>`);
});
// dynamic route with a username parameter
app.get("/greeting/:username", (req, res) => {
    const userName = req.params.username;
    res.send(`<h1>Hello, ${userName}! Welcome to our course!</h1>`);
});

app.get("/api/student", (req, res) => {
    const student = {
        id: 1,
        name: "Tom Taylor",
        age: 60,
        course: "Full Stack Web Development",
        expectedGraduation: "2024-12-31"
    };
    res.json(student);
});

// Start server - should be LAST
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});