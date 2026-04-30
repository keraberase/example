const express = require('express');
const app = express();

// PROOF — comment this line out and req.body becomes undefined
// uncomment it and everything works
app.use(express.urlencoded({ extended: true }));

app.post("/apply", (req, res) => {
    const reqBody = req.body;
    const applicant = reqBody.applicantName;
    const course = reqBody.selectedCourse;

    console.log(`Received application from ${applicant}:`);
    console.log(`${applicant} has applied for the ${course} course.`);
    console.log(`${applicant} has applied to study at ${reqBody.courseLevel} level.`);

    // log email to server console
    console.log(`Applicant email: ${reqBody.email}`);

    // formatted acknowledgement back to applicant
    res.send(`
        Dear ${applicant},

        Thank you for your application.
        You have applied for ${course} at ${reqBody.courseLevel} level.
        We will be in touch at ${reqBody.email}.

        Good luck!
        The Admissions Team
    `);
});

app.listen(3000, () => console.log("Server running on port 3000"));