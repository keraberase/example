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


app.post("/apply", (req, res) => {
    const reqBody = req.body;
    const applicant = reqBody.applicantName;
    const course = reqBody.selectedCourse;

    console.log(`Received application from ${applicant}:`);
    console.log(`${applicant} has applied for the ${course} course.`);
    console.log(`${applicant} has applied to study at ${reqBody.courseLevel} level.`);
    console.log(`Applicant email: ${reqBody.email}`);

   res.send(`
<!DOCTYPE html>
<html>
<head>
  <style>
    body { 
    font-family: Arial; 
    max-width: 600px; 
    margin: 50px auto; 
    background: #f5f5f5; 
    }
    .card { background: white; 
    padding: 30px; 
    border-radius: 10px; 
    box-shadow: 0 2px 10px rgba(0,0,0,0.1); 
    }
    h1 { 
    color: #2c3e50; 
    border-bottom: 2px solid #3498db; 
    padding-bottom: 10px; 
    }
    p { 
    line-height: 1.8; 
    color: #555; 
    }
    .highlight { 
    color: #3498db; 
    font-weight: bold; 
    }
    .footer { 
    margin-top: 20px; 
    color: #999; 
    font-size: 0.9rem; 
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Application Received </h1>
    <p>Dear <span class="highlight">${applicant}</span>,</p>
    <p>Thank you for your application.</p>
    <p><strong>Course:</strong> ${course}</p>
    <p><strong>Level:</strong> ${reqBody.courseLevel}</p>
    <p><strong>Email:</strong> ${reqBody.email}</p>
    <p>We will be in touch shortly.</p>
    <div class="footer">Good luck! — The Admissions Team</div>
  </div>
</body>
</html>
`);
});

// Start server - should be LAST
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});